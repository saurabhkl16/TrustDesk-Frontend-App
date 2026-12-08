
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-ai-assistant',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './ai-assistant.html',
  styleUrl: './ai-assistant.scss',
})
export class AiAssistant {
  question = '';

  conversations = [
    {
      question: 'My BlueBuds Air arrived damaged. Can I get a replacement?',
      answer:
        'I can help review this request. According to KB-REFUND-001, damaged products may be eligible for a replacement or refund review if reported within 7 calendar days of delivery. Please confirm your delivery date. Human approval is required before a refund is processed.',
      citations: ['KB-REFUND-001'],
      time: 'Just now',
    },
  ];

  suggestedQuestions = [
    'What is the refund policy?',
    'How long is the warranty period?',
    'When can I escalate a ticket?',
  ];

  askQuestion(): void {
    if (!this.question.trim()) {
      return;
    }

    this.conversations.push({
      question: this.question,
      answer:
        'Your question has been recorded. Connect the Spring Boot AI API to receive a knowledge-grounded answer with citations.',
      citations: [],
      time: 'Just now',
    });

    this.question = '';
  }

  useSuggestion(question: string): void {
    this.question = question;
  }
}
