import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';

import {
  AttachmentUploadItemResponse,
  AttachmentUploadResponse,
} from './chat-attachments.models';

const CONVERSATIONS_API_URL = '/api/v1/conversations';

@Injectable({ providedIn: 'root' })
export class ChatAttachmentsApiService {
  private readonly http = inject(HttpClient);

  uploadFile(
    conversationId: string,
    file: File,
  ): Observable<AttachmentUploadItemResponse> {
    const formData = new FormData();
    formData.append('files', file, file.name);

    const encodedConversationId = encodeURIComponent(conversationId);

    return this.http
      .post<AttachmentUploadResponse>(
        `${CONVERSATIONS_API_URL}/${encodedConversationId}/attachments`,
        formData,
        { withCredentials: true },
      )
      .pipe(
        map((response) => {
          const [item] = response.items;

          if (response.items.length !== 1 || item === undefined) {
            throw new Error('Réponse d’upload invalide.');
          }

          return item;
        }),
      );
  }
}
