import { Component, AfterViewInit, OnDestroy, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from "./navbar/home";
import MouseFollower from 'mouse-follower';
import gsap from 'gsap';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Home],
  templateUrl: './app.html',
  styleUrls: ['./app.css'] // ✅ must be "styleUrls" (plural)
})
export class App implements AfterViewInit, OnDestroy {
  protected readonly title = signal('api-demo');

  private cursor!: MouseFollower;

  ngAfterViewInit(): void {
    MouseFollower.registerGSAP(gsap);

    this.cursor = new MouseFollower({
      container: document.body,
      speed: 0.4,
      ease: 'expo.out'
    });
  }

  ngOnDestroy(): void {
    if (this.cursor) this.cursor.destroy();
  }
}
