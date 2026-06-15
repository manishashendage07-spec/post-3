import { Component, OnInit } from '@angular/core';
import { IPost } from '../models/posts';
import { SnackbarService } from '../services/snackbar.service';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {

  PostArr  : Array<IPost>= [
    {
      id: '1',
      title: "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
      body: "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto"
    },
    {
      id: '2',
      title: "qui est esse est rerum tempore vitae\nsequi sint nihil reprehenderit dolor ",
      body: "est rerum tempore vitae\nsequi sint nihil reprehenderit dolor beatae ea dolores neque\nfugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis\nqui aperiam non debitis possimus qui neque nisi nulla"
    },
    {
      id: '3',
      title: "ea molestias quasi exercitationem repellat qui ipsa sit aut",
      body: "et iusto sed quo iure\nvoluptatem occaecati omnis eligendi aut ad\nvoluptatem doloribus vel accusantium quis pariatur\nmolestiae porro eius odio et labore et velit aut"
    }
  ];
  constructor(private snackbar : SnackbarService) { }
geteditdata !: IPost
  ngOnInit(): void {
  }

  onaddpost(postobj : IPost){
    this.PostArr.push(postobj)
    this.snackbar.opensnackbar(`The New Post Is ${postobj.title} Is Added Successfully !!`)
  }
  onRemovepost(id : string){
    let getindex = this.PostArr.findIndex(s => s.id === id)
    this.PostArr.splice(getindex,1)
    this.snackbar.opensnackbar(`The Post Is Removed Succcessfully !!!`)
  }
  oneditpost(post : IPost){
    this.geteditdata = post

  }
  onUpdate(updatedobj : IPost){
    let getindex = this.PostArr.findIndex(s => s.id === updatedobj.id)
    this.PostArr[getindex] = updatedobj
    this.snackbar.opensnackbar(`The Post ${updatedobj.title} Is Updated Successfully !!`)
  }

}