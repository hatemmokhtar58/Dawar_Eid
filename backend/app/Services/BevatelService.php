<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class BevatelService
{
    private string $baseUrl;
    private string $apiKey;
    private int $accountId;
    private int $inboxId;

    public function __construct()
    {
        $this->baseUrl   = config('services.bevatel.base_url', 'https://app.bevatel.com');
        $this->apiKey    = config('services.bevatel.api_key', '');
        $this->accountId = (int) config('services.bevatel.account_id', 0);
        $this->inboxId   = (int) config('services.bevatel.inbox_id', 0);
    }

    /**
     * Create or update a contact by phone number.
     * Returns the contact ID or null on failure.
     */
    public function findOrCreateContact(string $phone): ?int
    {
        try {
            $response = Http::withHeaders([
                'api_access_token' => $this->apiKey,
                'api_account_id'   => $this->accountId,
                'Content-Type'     => 'application/json',
            ])->post("{$this->baseUrl}/developer/api/v1/contacts", [
                'phone_number' => $this->formatPhone($phone),
                'name'         => $phone,
            ]);

            if ($response->successful()) {
                return $response->json('id') ?? $response->json('data.id');
            }

            Log::warning('Bevatel: failed to create contact', [
                'phone' => $phone,
                'status' => $response->status(),
                'body' => $response->body(),
            ]);
        } catch (\Throwable $e) {
            Log::error('Bevatel: exception creating contact', ['error' => $e->getMessage()]);
        }

        return null;
    }

    /**
     * Send a WhatsApp coupon message to the customer.
     * Returns true on success.
     */
    public function sendCoupon(string $phone, string $cafeName, string $brandName, string $branchName): bool
    {
        $contactId = $this->findOrCreateContact($phone);

        if (!$contactId) {
            Log::error('Bevatel: cannot send message, contact not found/created', ['phone' => $phone]);
            return false;
        }

        $message = "🎉 مبروك! حصلتَ على ضيافة مجانية (قهوة) من *{$cafeName}* بمناسبة زيارتك لـ *{$branchName}*.\n\n"
                 . "⏰ العرض ساري لمدة *5 أيام*.\n\n"
                 . "يسعدنا خدمتك - دوّار السعادة ☕";

        try {
            $response = Http::withHeaders([
                'api_access_token' => $this->apiKey,
                'api_account_id'   => $this->accountId,
                'Content-Type'     => 'application/json',
            ])->post("{$this->baseUrl}/developer/api/v1/messages", [
                'inbox_id'   => $this->inboxId,
                'contact_id' => $contactId,
                'message'    => $message,
                'message_type' => 'outgoing',
            ]);

            if ($response->successful()) {
                Log::info('Bevatel: WhatsApp sent', ['phone' => $phone, 'cafe' => $cafeName]);
                return true;
            }

            Log::warning('Bevatel: failed to send message', [
                'phone' => $phone,
                'status' => $response->status(),
                'body' => $response->body(),
            ]);
        } catch (\Throwable $e) {
            Log::error('Bevatel: exception sending message', ['error' => $e->getMessage()]);
        }

        return false;
    }

    /**
     * Formats phone to E.164 (Saudi: starts with 966).
     */
    private function formatPhone(string $phone): string
    {
        $phone = preg_replace('/\D/', '', $phone);
        if (str_starts_with($phone, '05')) {
            $phone = '966' . substr($phone, 1);
        } elseif (str_starts_with($phone, '5') && strlen($phone) === 9) {
            $phone = '966' . $phone;
        }
        return '+' . ltrim($phone, '+');
    }
}
