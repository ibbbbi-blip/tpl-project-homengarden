import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-drip-irrigation',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './drip-irrigation.component.html',
  styleUrls: ['./drip-irrigation.component.css']
})
export class DripIrrigationComponent {

  kits = [
    {
      name: "Main Control Head",
      image: "assets/drip2.jpg",
      description: "Controls pressure, filtration, and flow of irrigation system.",
    },
    {
      name: "Secondary Control Head",
      image: "assets/drip3.jpg",
      description: "Provides additional regulation and localized irrigation control.",
    },
    {
      name: "Major Components of Drip Irrigation System",
      image: "assets/drip4.jpg",
      description: "Includes pump, filters, valves, pipes, and drippers.",
    },
    {
      name: "Pre Pump and Water Resource",
      image: "assets/drip5.jpg",
      description: "Supplies water source before entering irrigation pump.",
    },
    {
      name: "Pre Pump Protection",
      image: "assets/drp6.jpg",
      description: "Prevents debris from damaging pump and system.",
    },
    {
      name: "Pump",
      image: "assets/drip7.jpg",
      description: "Maintains required pressure and water flow.",
    },
    {
      name: "Filters",
      image: "assets/drip8.jpg",
      description: "Removes impurities to prevent emitter blockage.",
    },
    {
      name: "Hydraulic Control Valves, Check Valves and Air Valves",
      image: "assets/drip9.jpg",
      description: "Controls flow direction, pressure, and air release.",
    },
    {
      name: "Main Lines and Sub Mains",
      image: "assets/drip10.jpg",
      description: "Carries water from source to distribution lines.",
    },
    {
      name: "Automation",
      image: "assets/drip11.jpg",
      description: "Automates irrigation scheduling and water management.",
    },
    {
      name: "Fertigation and Chemigation",
      image: "assets/drip12.jpg",
      description: "Supplies nutrients and chemicals through irrigation.",
    },
    {
      name: "Fittings and Connectors",
      image: "assets/drip13.jpg",
      description: "Joins pipes securely and prevents leakage.",
    },
    {
      name: "Drip Emitters, Drip Tape and Drip Lines",
      image: "assets/drip14.jpg",
      description: "Delivers water precisely to plant roots.",
    },
  ];
showMore = false;

toggleReadMore() {
  this.showMore = !this.showMore;
}

}