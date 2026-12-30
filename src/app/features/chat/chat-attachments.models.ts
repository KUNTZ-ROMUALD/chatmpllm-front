import type { ConversationAttachmentStatus } from '../conversations/conversation.models';
export type AttachmentServerStatus = ConversationAttachmentStatus;

export type ChatAttachmentStatus =
  | 'queued'
  | 'uploading'
  | 'ready'
  | 'error';

export type AttachmentErrorCode =
  | 'file_too_large'
  | 'storage_unavailable'
  | 'persistence_failed'
  | 'temporary_registration_failed';

export interface ChatAttachmentDraft {
  readonly localId: string;
  readonly file: File;
  readonly originalFilename: string;
  readonly sizeBytes: number;
  readonly declaredFormat: string;
  readonly isValid: boolean;
  readonly status: ChatAttachmentStatus;
  readonly attachmentId: string | null;
  readonly uploadedConversationId: string | null;
  readonly detectedContentType: string | null;
  readonly processingStatus: AttachmentServerStatus | null;
  readonly errorMessage: string | null;
}

export interface AttachmentUploadItemResponse {
  readonly id: string | null;
  readonly original_filename: string;
  readonly detected_content_type: string;
  readonly size_bytes: number;
  readonly status: AttachmentServerStatus;
  readonly error_code: AttachmentErrorCode | null;
  readonly error_message: string | null;
}

export interface AttachmentUploadResponse {
  readonly items: readonly AttachmentUploadItemResponse[];
}

export interface ChatMessageAttachmentView {
  readonly id: string;
  readonly originalFilename: string;
  readonly detectedContentType: string | null;
  readonly sizeBytes: number;
  readonly status: AttachmentServerStatus;
}
