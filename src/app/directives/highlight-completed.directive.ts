import { Directive, ElementRef, Input, OnChanges, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHighlightCompleted]',
  standalone: true
})
export class HighlightCompletedDirective implements OnChanges {
  @Input('appHighlightCompleted') isCompleted = false;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnChanges(): void {
    const el = this.el.nativeElement as HTMLElement;
    if (this.isCompleted) {
      this.renderer.addClass(el, 'workout-completed');
      this.renderer.setStyle(el, 'border-left', '4px solid #00e676');
      this.renderer.setStyle(el, 'transition', 'border-left 0.3s ease, background-color 0.3s ease');
    } else {
      this.renderer.removeClass(el, 'workout-completed');
      this.renderer.removeStyle(el, 'border-left');
    }
  }
}
