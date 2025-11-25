
import './App.css';
import React, { Component } from 'react';
import Navbar from './Component/Navbar';
import News from './Component/News';
import NewsItem from './Component/NewsItem';



export default class App extends Component {
 
    render() {
    return (
     <div>
     <div className="container">      
      <Navbar></Navbar><br />
      <div className="row">
        <h2>News Monkey App</h2>  
        <div className="col-md-4">
            <NewsItem title="myTitle" description="mydese" imageUrl="https://i.blogs.es/4caa6b/passkeys/840_560.jpeg" newsUrl="TODO"/>
        </div>
        <div className="col-md-4">
            <NewsItem title="myTitle" description="mydese"/>
        </div>

        <div className="col-md-4">
            <NewsItem title="myTitle" description="mydese"/>
        </div>
      </div>
  
      
     </div>
      
      
     </div>
      
    )
  }
}

