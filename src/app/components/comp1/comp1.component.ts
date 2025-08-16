import { Component, inject } from '@angular/core';
import { CoreService } from '../../core/core.service';
import { Video } from '../../core/model/video.model';

@Component({
  selector: 'app-comp1',
  imports: [],
  templateUrl: './comp1.component.html',
  styleUrl: './comp1.component.scss',
})
export class Comp1Component {
  state = {
    navbar: ['home', 'about', 'contact'],
    products: ['laptop', 'mobile', 'tablet'],
    laptops: ['Dell', 'HP', 'Lenovo'],
    productActions: ['buy', 'sell', 'rent'],
    productActive: false,
  };
  laptopState = {
    vsCode: true,
    node: true,
    chrome: true,
    brand: true,
    notepad: false,
  };

  videoList: Video[] = [];

  _core = inject(CoreService);

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.getVideos();
    console.log("call");
  }

  getVideos() {
    if(this._core.videoData.length == 0) {
      this._core.getVideoList().subscribe(
        (response: any) => {
          this._core.videoData = this.videoList = response; // Assuming the response is an array of Video objects
          console.log(this.videoList, 'this.videoList');
        },
        (error) => {
          console.error('Error fetching video list:', error);
        }
      );
    } else {
      this.videoList = this._core.videoData;
    }
  }
}
