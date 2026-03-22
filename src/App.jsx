import React from 'react'
import "./App.css"
import { useEffect, useState , useRef } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub} from '@fortawesome/free-brands-svg-icons';
import {faBuilding, faMapMarkerAlt} from '@fortawesome/free-solid-svg-icons';
import HackerGrid from './hackerGrid';
import gsap from 'gsap';





const App = () => {

  const [user, setUser] = useState(null);  // to store user's data
  const [userName, setUserName] = useState(""); // for searching user's name
  const [error, setError] = useState(""); // to throw error

  const nameRef = useRef(null);

  const reposRef = useRef(null);
  const followersRef = useRef(null);
  const followingRef = useRef(null);

  const imgRef = useRef(null);
  

  //animation for img
  const imgAnimation = () => {

    if (!user) return; // jab tak user data nahi tab tak animation nahi

    // Rotate + FadeIn — image entry
    gsap.from(imgRef.current, {
      rotation: -180,
      scale: 0,
      opacity: 0,
      duration: 1,
      ease: "power3.out"
    });

    // Border Pulse — always on glow
    gsap.to(imgRef.current, {
      boxShadow: "0 0 20px #00ff88, 0 0 40px #00ff88",
      duration: 1.2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 1 // entry animation ke baad shuru ho
    });

  }

  // Glitch function for img
    const handleGlitch = () => {
      gsap.to(imgRef.current, {
        x: "random(-4, 4)",
        skewX: "random(-3, 3)",
        duration: 0.08,
        repeat: 6,
        yoyo: true,
        ease: "none",
        onComplete: () => {
          gsap.set(imgRef.current, { x: 0, skewX: 0 });
        }
      });
    };
  
  // animation for user.name
  const nameAnimation = () => { 
    
   
    if (!user) return;

    const el = nameRef.current;
    if (!el) return;

    const originalText = user.name || user.login;
    const glitchChars = "!@#$%^&*[]{}/<>?0123456789";

    let iterations = 0;

    const interval = setInterval(() => {
      el.textContent = originalText
        .split("")
        .map((char, i) => {
          if (i < iterations) return char; // sahi character
          // random glitch character
          return glitchChars[Math.floor(Math.random() * glitchChars.length)];
        })
        .join("");

      iterations += 0.5;

      if (iterations >= originalText.length) {
        el.textContent = originalText; // original text restore
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);

  }
  

  // Counter Animation
  const counterAnimation = () => {

    if (!user) return;

    // Counter animate karne ka function
    const animateCounter = (ref, target) => {
      let count = { val: 0 };

      gsap.to(count, {
        val: target,
        duration: 2,
        ease: "power1.out",
        onUpdate: () => {
          ref.current.textContent = Math.floor(count.val);
        },
      });
    };

    animateCounter(reposRef, user.public_repos);
    animateCounter(followersRef, user.followers);
    animateCounter(followingRef, user.following);



  }

  // functin for runing name and counter animaation together..
  const startAnimations = () => {
    nameAnimation();
    counterAnimation();
    imgAnimation();
  }

  // Magnetic button Effect Animation
  const btnRef = useRef(null);

  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;

    const handleMouseMove = (e) => {
      const rect = btn.getBoundingClientRect();

      // Button ka center
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Cursor ki distance center se
      const distX = e.clientX - centerX;
      const distY = e.clientY - centerY;

      // Button ko cursor ki taraf khicho
      gsap.to(btn, {
        x: distX * 0.4,   // 0.4 = magnetic strength
        y: distY * 0.4,
        duration: 0.3,
        ease: "power2.out",
      });
    };

    const handleMouseLeave = () => {
      // Wapas original position pe
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.4)", // spring effect
      });
    };

    btn.addEventListener("mousemove", handleMouseMove);
    btn.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      btn.removeEventListener("mousemove", handleMouseMove);
      btn.removeEventListener("mouseleave", handleMouseLeave);
    };

  }, [user]);

  // Card Animation 
  const cardRef = useRef(null);

  useEffect(() => {
    if (!user) return;

    const el = cardRef.current;
    if (!el) return;

    // Pehle card ko hide karo
    gsap.set(el, { opacity: 0, x: 0 });

    // Glitch timeline
    const tl = gsap.timeline({
      onComplete: () => startAnimations() //jb card animation pura hoga tb es function k andr k animations chlenge...
    });

    tl
      .to(el, { opacity: 1, duration: 0.1 })         // suddenly appear
      .to(el, { x: -8, duration: 0.05 })              // left jhatak
      .to(el, { x: 8, duration: 0.05 })               // right jhatak
      .to(el, { x: -5, duration: 0.05 })              // left
      .to(el, { x: 5, duration: 0.05 })               // right
      .to(el, { x: -3, duration: 0.05 })              // thoda left
      .to(el, { x: 0, duration: 0.05 })               // center — stable
      .to(el, { skewX: 10, duration: 0.05 })          // skew glitch
      .to(el, { skewX: -10, duration: 0.05 })
      .to(el, { skewX: 0, duration: 0.05 })           // normal
      .from(el, { filter: "blur(4px)", duration: 0.3, ease: "power2.out" }); // focus

  }, [user]);


 // Title Stagger Animatiom
  const headingRef = useRef();

  useEffect(() => {
    const spans = headingRef.current.querySelectorAll("span");

    gsap.fromTo(spans, 
      {y: 60, opacity: 0},
      {y: 0, opacity: 1,    
      duration: 0.6,
      stagger: 0.04,
      ease: "power3.out",
    });
  }, []);

  // function for converting api date format to great britain format
  const formatDate = (date) => {  // passing argument 
    return new Date (date).toLocaleDateString("en-GB") // new Date is use to change the date format
  }
 
  

 //API Handeling
  const fetchUser = async () => {

    if( userName == ""){
      setError("Type your username");
      return         // aage ka code execution hi rok do..
    }else{
      setError("");
    }

    try{
      const response = await fetch(`https://api.github.com/users/${userName}`);  // fetching data
      const data = await response.json();  // conerting it into JSON object format from JSON text format
    
      if (response.ok){  //jb API se response aaye tb 
        setUser(data);  // user state mei data store kr rhe h taki div(.card) dikhe
        console.log(user);
        setError("");

      }else{  /// jb response naa aaye
        setUser(null); // error aane pr user state mei null ho jayega jisse div(.card) nhi dickhega
        setError("Username not found");
        return  // aage ka code execution hi rok do..
      }
      
    }catch(err){
      setUser(null); // error aane pr user state mei null ho jayega jisse div(.card) nhi dickhega
      setError("Internet problem");
    }
    
  }

  return (
    <div  style={{ position: "relative" }}>

      <HackerGrid />  {/* background */}

      <div className='box' style={{ position: "relative", zIndex: 999 }}>
        <h1 ref={headingRef} style={{ overflow: "hidden" }}>
          {"GitHub Profile Finder".split("").map((letter, i) => (
            <span
              key={i}
              style={{ display: "inline-block" }}
            >
              {letter === " " ? "\u00A0" : letter}
            </span>
          ))}
        </h1>

        <br />

        <div className='search'>
          <input type="text" value={userName} onChange={(e) => setUserName(e.target.value)} placeholder=' Enter GitHub Username.. ' />
          <button onClick={fetchUser} className='searchBtn'>Search</button>
        </div>

        <br />

        {error && (   // error state jb true hoga tb dikhega ye..
          <p style={{color:"red"}}>{error}</p>
        )} 

        { user && (      // jb user mei data store tb hi div show hoga..
          <div  ref={cardRef} className='card'>

            <div className='upperSection'>
                
              <img 
                ref={imgRef}
                src = "https://avatars.githubusercontent.com/u/184889964?v=4"  alt="img"
                onMouseEnter={handleGlitch}  // hover pe glitch 😈

              />
              <div className='name'>
                <h2 ref={nameRef} style={{color:"#ffffff", fontFamily: "monospace" }}>{user.name}</h2>
                <p style={{color:"#39ff14"}}>{user.login}</p>
              </div>
              
              <p className='date' style={{color:"#00e5ff"}}>Joined: {formatDate(user.created_at)}</p>
            </div>
              
            <div className="middleSection">

              <p className='bio'  style={{color:"#a0ffb0"}}>
                {user.bio}
              </p>

              <div className="about">
                <div>
                  <h6>Repositories</h6>
                  <h5 ref={reposRef}>0</h5>
                </div>
                
                <div>
                  <h6>Followers</h6>
                  <h5 ref={followersRef}>0</h5>
                </div>

                <div>
                  <h6>Following</h6>
                  <h5 ref={followingRef}>0</h5>
                </div>

              </div>

            </div>

            <div className="lowerSection">
              <div className='moreDetail'>
                <div>
                  <p style={{color:"white"}}><FontAwesomeIcon icon = {faMapMarkerAlt} /></p>
                  <p style={{color:"#7fff7f"}}>{user.location}</p>
                </div>
                <div>
                  <p style={{color:"white"}}>< FontAwesomeIcon icon = {faBuilding} /></p>
                  <p style={{color:"#7fff7f"}}>{user.company}</p>
                </div>
              </div>

              <button>
                <a href={user.html_url} target='_blank'  ref={btnRef} style={{textDecoration:"none" ,color:"white"}}>
                  < FontAwesomeIcon icon = {faGithub} /> View Profile
                </a>
              </button>
            </div>

          </div>
        )}
        
      </div>

    </div>
  )
    
      
 }
  

export default App