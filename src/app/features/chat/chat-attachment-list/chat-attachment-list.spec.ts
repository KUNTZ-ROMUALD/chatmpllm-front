import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChatAttachmentList } from './chat-attachment-list';

describe('ChatAttachmentList', () => {
  let component: ChatAttachmentList;
  let fixture: ComponentFixture<ChatAttachmentList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChatAttachmentList],
    }).compileComponents();

    fixture = TestBed.createComponent(ChatAttachmentList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
