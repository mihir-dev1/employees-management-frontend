import { Component, inject } from '@angular/core';
import { Video } from '../../core/model/video.model';
import { CoreService } from '../../core/core.service';

@Component({
  selector: 'app-comp2',
  imports: [],
  templateUrl: './comp2.component.html',
  styleUrl: './comp2.component.scss',
})
export class Comp2Component {
  videoList: Video[] = [];

  _core = inject(CoreService);

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.getVideos();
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
