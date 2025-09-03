import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatStepperModule } from '@angular/material/stepper';
import { RoadmapItem } from '../../../models/roadmap-item.models';
@Component({
  selector: 'app-roadmap-list',
  imports: [MatStepperModule, MatButtonModule],
  templateUrl: './roadmap-list.html',
  styleUrl: './roadmap-list.scss',
})
export class RoadmapList {
  @Input()
  data: RoadmapItem[] = [];

  @Output()
  stepRemoved = new EventEmitter<string>();
  }
