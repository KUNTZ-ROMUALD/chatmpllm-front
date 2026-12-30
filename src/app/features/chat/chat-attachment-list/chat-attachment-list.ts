import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';

import {
  ChatAttachmentDraft,
  ChatAttachmentStatus,
  ChatMessageAttachmentView,
} from '../chat-attachments.models';



@Component({
  selector: 'app-chat-attachment-list',
  templateUrl: './chat-attachment-list.html',
  styleUrl: './chat-attachment-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChatAttachmentList {
  readonly attachments = input.required<readonly ChatAttachmentDraft[]>();
  readonly removeAttachment = output<string>();

  readonly displayMode = input<'draft' | 'message'>('draft');
  readonly messageAttachments =
    input<readonly ChatMessageAttachmentView[]>([]);


  statusLabel(attachment: ChatAttachmentDraft): string {
    switch (attachment.status) {
      case 'queued':
        return 'En attente';
      case 'uploading':
        return 'Envoi…';
      case 'error':
        return 'Erreur';
      case 'ready':
        return this.processingStatusLabel(attachment.processingStatus);
    }
  }

  messageStatusLabel(
    status: ChatMessageAttachmentView['status'],
  ): string {
    switch (status) {
      case 'pending':
        return 'En attente de traitement';
      case 'processing':
        return 'Analyse en cours';
      case 'ready':
        return 'Analyse terminée';
      case 'failed':
        return 'Échec du traitement';
    }
  }

  typeLabel(attachment: ChatAttachmentDraft): string {
    if (attachment.detectedContentType === 'application/octet-stream') {
      return `Type non déterminé · format .${attachment.declaredFormat}`;
    }

    return attachment.detectedContentType ??
      `Format .${attachment.declaredFormat} déclaré par le nom du fichier`;
  }

  messageTypeLabel(contentType: string | null): string {
    if (contentType === null) {
      return 'Type inconnu';
    }

    const knownTypes: Record<string, string> = {
      'application/pdf': 'PDF',
      'application/msword': 'DOC',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
        'DOCX',
      'image/png': 'PNG',
      'image/jpeg': 'JPEG',
      'image/webp': 'WEBP',
      'text/plain': 'TXT',
      'text/markdown': 'MD',
      'text/x-markdown': 'MD',
    };

    return knownTypes[contentType] ?? contentType;
  }

  formattedSize(sizeBytes: number): string {
    return sizeBytes < 1_000_000
      ? `${(sizeBytes / 1_000).toFixed(0)} KB`
      : `${(sizeBytes / 1_000_000).toFixed(2)} MB`;
  }

  canRemove(attachment: ChatAttachmentDraft): boolean {
    // Aucun endpoint de suppression n’est fourni pour un fichier téléversé.
    return attachment.status === 'queued' || attachment.status === 'error';
  }

  fileTypeBadge(attachment: ChatAttachmentDraft): string {
    const extension = attachment.declaredFormat.toUpperCase();

    return extension.length > 0 ? extension : 'FICHIER';
  }

  private processingStatusLabel(
    status: ChatAttachmentDraft['processingStatus'],
  ): string {
    switch (status) {
      case 'pending':
        return 'En attente de traitement';
      case 'processing':
        return 'Analyse en cours';
      case 'ready':
        return 'Prêt';
      case 'failed':
        return 'Échec du traitement';
      default:
        return 'Téléversé';
    }
  }
}
