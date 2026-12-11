import React from 'react';
import About from './About'
import Projects from './Projects';

function Contents({page}){
    if(page == "About"){
        return(
            <About></About>
        )        
    }
    else if(page=="Projects"){
        return(
            <Projects></Projects>
        )   
    }
    else{
        return(
            <div>ERROR LOADING PAGE CONTENTS</div>
        )
    }

}

export default Contents