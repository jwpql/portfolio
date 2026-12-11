import React from 'react';
import pfp from './pfp.png'

function About(){
    return(
        <div className="App">
            <div className='About-content'>
                <img src={pfp} className = 'About-image' alt="Profile picture"></img>
                <div className = 'About-text'>
                    <h1 style={{ fontWeight:'normal' }}>Hi, I'm <span style={{ fontWeight:'bold' }}>Julia Wu</span>.</h1>
                    <p>I'm a senior at the University of Florida with a major in <span style={{ fontWeight:'bold' }}>Computer Science</span> and a minor in <span style={{ fontWeight:'bold' }}>Digital Arts & Sciences</span>.
                        <br></br>
                        <br></br>
                        I'm currently looking for entry-level roles related to software engineering, game development, or UI design.
                    </p>
                </div>
            </div>
            <div>
                <br></br><br></br>Contact: jwu3@ufl.edu</div>
        </div>
    )
}

export default About