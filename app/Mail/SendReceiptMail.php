<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class SendReceiptMail extends Mailable
{
    use Queueable, SerializesModels;

    public $order;
    public $order_items;

    public function __construct($order,$order_items)
    {
        $this->order = $order;
        $this->order_items = $order_items;
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Custom Jerseys Payment Confirmation',
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'mails.receipt',
        );
    }

    /**
     * Get the attachments for the message.
     *
     * @return array<int, \Illuminate\Mail\Mailables\Attachment>
     */
    public function attachments(): array
    {
        return [];
    }
}
