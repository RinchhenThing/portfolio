import React from "react";
import Typewriter from "typewriter-effect";

const Type = () => {
    return (
        <Typewriter
          options={{
            strings: [
              "Aspiring Network Engineer",
              "CCNA Candidate | Network Enthusiast",
              "Exploring Network Automation",
              "Linux & Open Source Enthusiast"
            ],
            autoStart: true,
            loop: true,
            deleteSpeed: 50,
          }}
        />
      )
}

export default Type
