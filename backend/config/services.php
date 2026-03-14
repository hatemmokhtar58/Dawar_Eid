<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Third Party Services
    |--------------------------------------------------------------------------
    */

    'mailgun' => [
        'domain'   => env('MAILGUN_DOMAIN'),
        'secret'   => env('MAILGUN_SECRET'),
        'endpoint' => env('MAILGUN_ENDPOINT', 'api.mailgun.net'),
        'scheme'   => 'https',
    ],

    'postmark' => [
        'token' => env('POSTMARK_TOKEN'),
    ],

    'ses' => [
        'key'    => env('AWS_ACCESS_KEY_ID'),
        'secret' => env('AWS_SECRET_ACCESS_KEY'),
        'region' => env('AWS_DEFAULT_REGION', 'us-east-1'),
    ],

    /*
    |--------------------------------------------------------------------------
    | Bevatel WhatsApp API
    |--------------------------------------------------------------------------
    */
    'bevatel' => [
        'base_url'   => env('BEVATEL_BASE_URL', 'https://app.bevatel.com'),
        'api_key'    => env('BEVATEL_API_KEY'),
        'account_id' => env('BEVATEL_ACCOUNT_ID'),
        'inbox_id'   => env('BEVATEL_INBOX_ID'),
    ],

];
