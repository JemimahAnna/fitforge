import {
  Directive, ElementRef, Input, HostListener,
  Renderer2, OnDestroy
} from '@angular/core';

@Directive({
  selector: '[appTooltip]',
  standalone: true
})
export class TooltipDirective implements OnDestroy {
  @Input('appTooltip') tooltipText = '';

  private tooltipEl: HTMLElement | null = null;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.createTooltip();
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.destroyTooltip();
  }

  ngOnDestroy(): void {
    this.destroyTooltip();
  }

  private createTooltip(): void {
    if (!this.tooltipText) return;
    this.tooltipEl = this.renderer.createElement('div') as HTMLElement;
    this.renderer.addClass(this.tooltipEl, 'custom-tooltip');
    this.renderer.setProperty(this.tooltipEl, 'innerText', this.tooltipText);
    this.renderer.appendChild(document.body, this.tooltipEl);

    const rect = (this.el.nativeElement as HTMLElement).getBoundingClientRect();
    if (this.tooltipEl) {
      this.renderer.setStyle(this.tooltipEl, 'top', `${rect.top - 40 + window.scrollY}px`);
      this.renderer.setStyle(this.tooltipEl, 'left', `${rect.left + rect.width / 2}px`);
    }
  }

  private destroyTooltip(): void {
    if (this.tooltipEl) {
      this.renderer.removeChild(document.body, this.tooltipEl);
      this.tooltipEl = null;
    }
  }
}
