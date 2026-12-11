import React, { useState, useEffect, useRef, useCallback } from 'react';
import './App.css';

import pfp from './pfp.png'
import ss1 from './project-images/ss1.png'
import ss2 from './project-images/ss2.png'
import ss3 from './project-images/ss3.png'
import ss4 from './project-images/ss4.png'
import ss5 from './project-images/ss5.png'
import pw1 from './project-images/pw1.png'
import el1 from './project-images/el1.png'
import el2 from './project-images/el2.png'
import el3 from './project-images/el3.png'
import el4 from './project-images/el4.png'
import el5 from './project-images/el5.png'
import el6 from './project-images/el6.png'
import el7 from './project-images/el7.png'
import vn1 from './project-images/vn1.png'
import vn2 from './project-images/vn2.png'
import vn3 from './project-images/vn3.png'
import rmp1 from './project-images/rmp1.png'
import rmp2 from './project-images/rmp2.png'
import rmp3 from './project-images/rmp3.jpg'
import rmp4 from './project-images/rmp4.jpg'
import rmp5 from './project-images/rmp5.png'


function Details({name}) {
  const [description, setDescription] = useState("Invalid project selected.");
  const [images, setImages] = useState([pfp]);
  const list = images.map(image => <img src={image} className='Details-image' onClick={() => openModal(image)}></img>);

  function setContents(){
    if(name=="Souchong and Songbirds"){
      setDescription("Restaurant management game made for Game Content Production 2. Serve customers, gossip with coworkers, earn money! Made using Unity and C#.<br><br><a href='https://jwpql.itch.io/souchong-songbirds'>Itch.io link</a>");
      setImages([ss1, ss2, ss3, ss4, ss5]);
    }
    else if(name=="Portfolio Website"){
      setDescription("This website! Prototyped in Figma, implemented using React and Javascript.");
      setImages([pw1]);
    }
    else if(name=="Extra Life Graphics"){
      setDescription("Collaborated with another design coordinator to design a mascot and create graphics including social media posts, stream overlays, and flyers for a 24-hour charity livestream hosted by the BA in Digital Arts & Sciences Society.");
      setImages([el1, el2, el3, el4, el5, el6, el7]);
    }
    else if(name=="Job Fair"){
      setDescription("Visual novel about going to a fantasy job fair. Choose your dialogue wisely to leave a good impression! Currently in development, with 3 recruiters and 6 endings implemented.<br><br><a href='https://jwpql.itch.io/career-fair-visual-novel'>Itch.io link</a>");
      setImages([vn1, vn2, vn3]);
    }
    else if(name=="Respect Me Project"){
      setDescription("Worked with another intern to design and implement a website on Wixsite. Designed a mascot for the project. Created designs for merchansie, website assets, and social media posts.<br><br><a href='https://www.respectmeproject.com/home'>Respect Me Project</a>");
      setImages([rmp1, rmp2, rmp3, rmp4, rmp5]);
    }
    else if(name == "Xpump"){
      setDescription("- Collaborated in a group of 4 to make a website promoting exercise through gamification and competition where users could create an account, log workouts, receive points, check progress, and view their rank on a leaderboard. Worked on and successfully implemented and debugged account registration, deletion, login functions.<br></br><br></br><a href='https://github.com/anncy0413/CEN303'>Github</a>");
      setImages([]);
    }
    else if(name == "Programming Language"){
      setDescription("Implemented a lexer, parser, interpreter, and evaluator for a Java-based programming language using object-oriented programming.");
      setImages([]);
    }
    else if(name == "File System"){
      setDescription("Developed a library of functions to read data representing a file system from a .wad file, create files and directories in the file system, and write to files. Wrote a file system daemon using the FUSE API allowing users to mount directories, add folders, and create/write to files using system calls on a Linux based virtual machine.");
      setImages([]);
    }
  }

  function closeModal(){
    var modal = document.getElementById("modal");
    modal.style.display="none";
  }

  function openModal(img){
    var modal = document.getElementById("modal");
    var image = document.getElementById("modal-image");
    modal.style.display="flex";
    image.src = img;
  }

  return (
    <div className="App" onLoad={() => setContents()}>
      <h2>{name}</h2>
       <div className="Details-text" dangerouslySetInnerHTML={{__html: description}}></div>
       <div>{list}</div>
       <div className="Modal-background" id='modal' onClick={() => closeModal()}>
          <img src={el5} className="Modal-image" id="modal-image"></img>
        </div>
    </div>
  );
}

export default Details;
