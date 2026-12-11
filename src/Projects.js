import React, { useState } from "react";
import ss from './project-images/ss.png'
import extralife from './project-images/extra life carousel.jpg'
import vn from './project-images/vn.png'
import rmp from './project-images/rmp.png'
import pfp from './pfp.png';
import xp from './project-images/xp.png';
import plc from './project-images/plc.png';
import fs from './project-images/fs.png'
import Details from './Details';

function Projects(){
    const [style_pr, setStyle_pr] = useState("selected");
    const [style_de, setStyle_de] = useState("unselected");
    const [style_3d, setStyle_3d] = useState("unselected");

    const [show_pr, setShow_pr] = useState(true);
    const [show_de, setShow_de] = useState(false);
    const [show_3d, setShow_3d] = useState(false);

    const [onProjectsPage, setOnProjectsPage] = useState(true);
    const [projectName, setProjectName] = useState("");

    function select_pr(){
        if(style_pr == "selected"){
            setStyle_pr("unselected");
            setShow_pr(false);
        }
        else{
            setStyle_pr("selected");
            setShow_pr(true);
        }
    }

    function select_de(){
        if(style_de == "selected"){
            setStyle_de("unselected");
            setShow_de(false);
        }
        else{
            setStyle_de("selected");
            setShow_de(true);
        }
    }

    function openPage(name){
        setOnProjectsPage(false)
        setProjectName(name);
    }


    if(!onProjectsPage){
        return(
            <div>
                <button className="Link" onClick={()=>setOnProjectsPage(true)}> &lt; back</button>
                <Details name={projectName}></Details>
            </div>
        )
    }

    return(
        <div className="App">
            <div>
                <h1>Projects</h1>
            </div>
            <div>
                <div className='Project-categories'>Categories:</div>
                <div className={style_pr} onClick={() => select_pr()}>Programming</div>
                <div className={style_de} onClick={() => select_de()}>Design</div>
                {/*<div className={style_3d}>3D</div>*/}
            </div>
            <div className='Project-content'>

                {/*visual novel*/}
                <div className='Project' style={{display: show_pr ? 'block' : 'none', visibility: show_pr ? 'visible' : 'hidden'}}>
                    <img src={vn} className='Project-image' onClick={()=>openPage("Job Fair")}></img>
                    <div className='Project-text'>
                        <h2>Fantasy Job Fair Visual Novel</h2>
                        <div>
                            <div className='Project-tag'>C#</div>
                            <div className='Project-tag'>Unity</div>
                            <div className='Project-tag'>2026</div>
                        </div>
                        <div className='Project-paragraph'>
                            Visual novel about going to a fantasy job fair. 
                            <br></br>
                            <br></br>
                            <a href="https://jwpql.itch.io/career-fair-visual-novel">Itch.io link</a>
                        </div>
                    </div>
                </div>

                {/*PLC*/}
                <div className='Project' style={{display: show_pr ? 'block' : 'none', visibility: show_pr ? 'visible' : 'hidden'}}>
                    <img src={plc} onClick={()=>openPage("Programming Language")} className='Project-image'></img>
                    <div className='Project-text'>
                        <h2>Programming language</h2>
                        <div>
                            <div className='Project-tag'>Java</div>
                        </div>
                        <div className='Project-paragraph'>
                            Implemented a lexer, parser, interpreter, and evaluator for a Java-based programming language using object-oriented programming.
                        </div>
                    </div>
                </div>

                {/*Extra Life*/}
                <div className='Project' style={{display: show_de ? 'block' : 'none', visibility: show_de ? 'visible' : 'hidden'}}>
                    <img src={extralife} onClick={()=>openPage("Extra Life Graphics")} className='Project-image'></img>
                    <div className='Project-text'>
                        <h2>Extra Life mascot + graphics</h2>
                        <div>
                            <div className='Project-tag'>Procreate</div>
                            <div className='Project-tag'>Canva</div>
                            <div className='Project-tag'>2026</div>
                        </div>
                        <div className='Project-paragraph'>
                            Designed a mascot and made graphics to promote a charity livestream hosted by the BA in Digital Arts & Sciences club.
                        </div>
                    </div>
                </div>

                {/*Current website*/}
                <div className='Project' style={{display: show_pr || show_de ? 'block' : 'none', visibility: show_pr || show_de ? 'visible' : 'hidden'}}>
                    <img src={pfp} className='Project-image' onClick={()=>openPage("Portfolio Website")}></img>
                    <div className='Project-text'>
                        <h2>Portfolio website</h2>
                        <div>
                            <div className='Project-tag'>React</div>
                            <div className='Project-tag'>Javascript</div>
                            <div className='Project-tag'>Figma</div>
                            <div className='Project-tag'>2026</div>
                        </div>
                        <div className='Project-paragraph'>
                            Prototyped and implemented a personal website!
                        </div>
                    </div>
                </div>

                {/*restaurant game*/}
                <div className='Project' style={{display: show_pr ? 'block' : 'none', visibility: show_pr ? 'visible' : 'hidden'}}>
                    <img src={ss} className='Project-image' onClick={()=>openPage("Souchong and Songbirds")}></img>
                    <div className='Project-text'>
                        <h2>Souchong & Songbirds</h2>
                        <div>
                            <div className='Project-tag'>C#</div>
                            <div className='Project-tag'>Unity</div>
                            <div className='Project-tag'>2025</div>
                        </div>
                        <div className='Project-paragraph'>
                            Restaurant management game made for Game Content Production 2. 
                            Serve customers, gossip with coworkers, earn money!
                            <br></br>
                            <br></br>
                            <a href="https://jwpql.itch.io/souchong-songbirds">Itch.io link</a>
                        </div>
                    </div>
                </div>

                {/*file system*/}
                <div className='Project' style={{display: show_pr ? 'block' : 'none', visibility: show_pr ? 'visible' : 'hidden'}}>
                    <img src={fs} className='Project-image' onClick={()=>openPage("File System")}></img>
                    <div className='Project-text'>
                        <h2>User Space File System</h2>
                        <div>
                            <div className='Project-tag'>Linux</div>
                            <div className='Project-tag'>C++</div>
                            <div className='Project-tag'>2025</div>
                        </div>
                        <div className='Project-paragraph'>
                            Developed a library of functions to read data representing a file system from a .wad file, create files and directories in the file system, and write to files.
                            
                        </div>
                    </div>
                </div>

                {/*Xpump*/}
                <div className='Project' style={{display: show_pr ? 'block' : 'none', visibility: show_pr ? 'visible' : 'hidden'}}>
                    <img src={xp} onClick={()=>openPage("Xpump")} className='Project-image'></img>
                    <div className='Project-text'>
                        <h2>XPump</h2>
                        <div>
                            <div className='Project-tag'>React</div>
                            <div className='Project-tag'>MongoDB</div>
                            <div className='Project-tag'>NodeJS</div>
                            <div className='Project-tag'>2025</div>
                        </div>
                        <div className='Project-paragraph'>
                            Collaborated in a group of 4 to make a website promoting exercise through gamification and competition where users could create an account, log workouts, receive points, check progress, and view their rank on a leaderboard.
                            <br></br>
                            <br></br>
                            <a href="https://github.com/anncy0413/CEN3031">Github</a>
                        </div>
                    </div>
                </div>

                {/*Respect Me Project*/}
                <div className='Project' style={{display: show_de ? 'block' : 'none', visibility: show_de ? 'visible' : 'hidden'}}>
                    <img src={rmp} onClick={()=>openPage("Respect Me Project")} className='Project-image'></img>
                    <div className='Project-text'>
                        <h2>Respect Me Project</h2>
                        <div>
                            <div className='Project-tag'>Procreate</div>
                            <div className='Project-tag'>Wixsite</div>
                            <div className='Project-tag'>2025</div>
                        </div>
                        <div className='Project-paragraph'>
                            Designed a website, mascot, and merchandise for the Respect Me Project as an intern.
                            <br></br>
                            <br></br>
                            <a href="https://www.respectmeproject.com/home">Respect Me Project</a>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Projects