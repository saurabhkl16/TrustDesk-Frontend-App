import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { AiApi, RAGAnswerResponse } from './ai-api';

interface Conversation {
  question: string;
  response: RAGAnswerResponse;
  time: Date;
}

@Component({
  selector: 'app-ai-assistant',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './ai-assistant.html',
  styleUrl: './ai-assistant.scss',
})
export class AiAssistant {
  question = '';

  conversations: Conversation[] = [];

  isLoading = false;
  errorMessage = '';

  suggestedQuestions = [
    'What is the refund policy?',
    'How long is the warranty period?',
    'When can I escalate a ticket?',
  ];

  constructor(
    private aiApi: AiApi,
    private changeDetector: ChangeDetectorRef,
  ) {}

  askQuestion(): void {
    const userQuestion = this.question.trim();

    if (!userQuestion || this.isLoading) {
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.aiApi
      .generateAnswer({
        question: userQuestion,
        topK: 5,
      })
      .subscribe({
        next: (response) => {
          this.conversations.unshift({
            question: userQuestion,
            response,
            time: new Date(),
          });

          this.question = '';
          this.isLoading = false;
          this.changeDetector.markForCheck();
        },
        error: (error) => {
          console.error('AI answer API failed:', error);

          this.errorMessage = 'Unable to generate an answer. Please try again.';

          this.isLoading = false;
          this.changeDetector.markForCheck();
        },
      });
  }

  useSuggestion(question: string): void {
    this.question = question;
  }
}
