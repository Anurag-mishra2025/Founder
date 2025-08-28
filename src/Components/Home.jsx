
import { useState } from 'react';
import './Home.css'
import image1 from '../assets/image1.jpg'
import { BiSearch } from 'react-icons/bi';
import { MdIosShare } from 'react-icons/md';
import { HiOutlineDotsHorizontal } from 'react-icons/hi';
import Profile from '../assets/Profile.png';
import { FaChevronDown } from 'react-icons/fa';
import { FaRegFile } from 'react-icons/fa';
import { HiOutlineCalendarDateRange } from 'react-icons/hi2';
import { BiSortAlt2 } from 'react-icons/bi';
import { FaFileLines } from 'react-icons/fa6';
import { AiTwotoneCloseCircle } from 'react-icons/ai';
import { HiOutlineArrowTurnDownLeft } from 'react-icons/hi2';


const Home = () => {

  return (

    <div className='home'>

      <img id='image' src={image1} alt="photo" />
      <div className='box'>
        <div className='text'>
          <span id='text1'>Founder's Launchpad Sprint</span>
          <br />
          <br /><br />
          <span id='text2'>Stop Guessing. Build Your Startup's Growth Foundation in 14 Days!</span>
          <br /><br /><br /><br />
          <span className="text3">As a founder, does this feel familiar?</span>
           <br />
           <br />
          <i>You have a brilliant idea and the ambition to match. But you're drowning in a sea of "expert advice" and endless possibilities. You're...</i>
          <div id='list'>
            <li>✅ Paralyzed by choice, unsure which marketing channel or growth tactic to focus on first.</li>
            <li>✅ Worried about burning through cash on experiments that lead nowhere.</li>
            <li>✅ Struggling to articulate your value in a way that makes customers say, "I need that!"</li>
            <li>✅ Feeling the pressure to show traction, but you're stuck in the planning phase.</li>
            <br />
          </div>
          <span><i>If you stay on this path, you risk wasting your most valuable resources:</i></span> <span id='text4'><i >time and momentum.</i></span>
          <br /><br /><br /><br />
          <span id="text5">"Harsh brings rare energy and clarity... his GTM playbook got us to #3 Product of the Day on PH and early VC interest."</span>
          <br /><br />
          <div className="line"></div>
          <p id="para">"At Exopods, his GTM playbook got us to #3 Product of the Day on Product Hunt and early VC interest. At ThinkDiffusion, he’s been the driving force behind feature launches, creator <br /> community growth, and AI storytelling. He’s a product-growth builder with deep instincts and sharp execution.”</p>
          <br />
          <span><i><b>Ashish Gupta</b></i></span>
          <br /><br />
          <span><i>Head of AI, ThinkDiffusion | Exopods</i></span>
          <br /><br /><br /><br />
          <span className='text3'>This is why I created the Founder's Launchpad Sprint.</span>
          <p>It’s not more theory. It’s a disciplined, 100% focused system designed to cut through the noise and give you exactly what you need to launch with confidence. <br /> <br />

            In just two weeks, we will work together to build the four critical pillars of your growth engine. You won't just get a strategy; you'll get a tangible, step-by-step playbook you can execute immediately.</p>
          <br /><br /> <br />
          <span className="text3">Your Growth Toolkit, Delivered.</span> <br />
          <span>At the end of our sprint, you will have a complete Notion dashboard containing four essential assets:</span>
          <li className='list1'>Your Customer Acquisition Map</li>
          <span>A visual, step-by-step funnel showing exactly how you'll turn strangers into paying customers, with the key metrics to track at every stage.</span>
          <li className='list1'>Your First 90-Day Content Plan</li>
          <span>A strategic content calendar with themes, topics, and formats designed to build authority and attract your ideal customer profile without guesswork.</span>
          <li className='list1'>Your Irresistible Offer, Clarified</li>
          <span>A perfectly articulated value proposition and pricing model that makes your product a "no-brainer" for the right people.</span>
          <li className='list1'>Your Prioritized 90-Day Action Plan</li>
          <span>A clear, week-by-week roadmap of the highest-impact actions you need to take to gain traction and build momentum post-sprint.</span>  <br /> <br /> <br />
          <span className='text3'>A Simple, Powerful Process</span> <br />
          <span>We do it all asynchronously, no time-wasting meetings. Just focused work and clear communication.</span>
          <ol>
            <li className='list2'>1. Discovery & Kickoff (Day 1-2)</li>
            <span className='text6'>We start with a deep-dive call. Then, you'll get access to a shared Notion workspace and Slack channel, our home base for the next two weeks.</span> <br />
            <li className='list2'>The Sprint (Day 3-12)</li>
            <span className='text6'>This is where we build. I'll work on your deliverables, providing daily updates and asking for feedback via Loom videos and focused questions in Slack. You provide input; I do the heavy <br /> lifting.</span> <br />
            <li className='list2'>Handoff & Launch (Day 13-14)</li>
            <span className='text6'>I'll deliver your completed Growth Toolkit via a final, detailed Loom walkthrough. You get a clear plan and 30 days of follow-up email support to ensure you launch with confidence.</span>
          </ol> <br /> <br /> <br />
          <span id='text7'>Pricing Plans</span> <br />

          <table border="2px">
            <thead>
              <th>Plan</th>
              <th>Price</th>
              <th>Best for</th>
              <th>What's include</th>
            </thead>
            <tbody>
              <tr>
                <td>Starter</td>
                <td>₹25,000 (~$300)</td>
                <td>Early-stage / solo founders <br /> validating GTM</td>
                <td>- 1:1 async sprint (2 weeks)- Custom <br /> GTM funnel map (Notion)- 30-min <br /> kickoff call</td>
              </tr>
              <tr>
                <td>full Sprint</td>
                <td>₹50,000 (~$600)</td>
                <td>Founders ready to launch/scale</td>
                <td>- Everything in Starter- Offer & <br /> messaging clarity- Content + <br />traction roadmap- 1:1 Slack async <br /> support</td>
              </tr>
              <tr>
                <td>Advisory+</td>
                <td>₹75,000 (~$900)</td>
                <td>High-growth teams needing <br /> ongoing strategy</td>
                <td>- Everything in Full Sprint- 30-day <br /> async access via Slack- 3 GTM <br /> check-ins- Priority reviews +  <br />custom templates</td>
              </tr>
            </tbody>
          </table>
          <span id='underline'>💡 <i><u> Most founders go for Full Sprint to get clarity + a tactical roadmap. If you’re early, the Starter is great to kick off. Advisory+ is for fast-moving teams.</u></i></span> <br /> <br /> <br />
          <span id='text8' >Hi, I'm Harsh.</span> <br />
          <img id='pic' src={Profile} alt=" photo" />
          <p className='para1'>My expertise sits at the intersection of three areas that make or break early-stage startups: <span id='text9'> Product, Technology, and Go-to-Market.</span> I'm a hands-on operator who loves to build and scale.</p> <br />
          <p className='para1'>As the co-founder of two startups, Krut AI and Snive, I built products, wrote code, and secured our first customers. This journey led to an acquisition by ThinkDiffusion, where I now help  <br />scale the company using the AI-driven growth systems I've honed over the years.</p>
          <p className='para1'>My philosophy is that growth isn't about random tactics; it's about building an intelligent system. This sprint is my distilled process for installing that system into your startup, giving you <br /> the foundation to ship and scale smart.</p> <br />
          <span className='para1'>Let's connect on <a className='link' href="https://www.linkedin.com/in/harshxgrowth/"> Linkedin.</a> </span> <br /><br /><br />
          <span className="text3">Trusted by Founders, Leaders, and Builders</span> <br /><br />
          <i>I'm proud to have worked alongside some of the sharpest minds in tech. Here's what they have to say.</i> <br />
          <div className="ln"></div><br /> <br />
          <span className='line1'> "Harsh brings rare energy and clarity... his GTM playbook got us to #3 Product of the Day on PH and early VC interest."</span>
          <div className="line2" id='ln1'></div><br />
          <b> <i>Ashish Gupta</i></b> <br />
          <b> <i>Head of AI, ThinkDiffusion | Exopods </i></b> <div className="ln"></div> <br /> <br />
          <span className="line1"> "His work helped us move from concept to a scalable, audit-ready platform."</span>
          <div className="line2" id='ln2'></div> <br />
          <b><i>Yashanth Ponnanna</i></b> <br />
          <b><i>Founder & CEO, Dheera | Ex-PayPal, Antler</i></b> <br />
          <div className="ln"></div><br />
          <span className='line1'>"Harsh has strong market instincts and real founder energy... he’s a high-impact operator to watch."</span>
          <div className="line2" id='ln3' ></div> <br />
          <b><i>Srinivasa D. Chakravadhanula</i></b> <br />
          <b><i>VP Engineering & India Site Lead | Certified Independent Director</i></b> <br /> <br /> <br /> <br />
          <span className="text3">Ready to Build with Clarity?</span> <br />
          <p className="para1">If you're ready to stop spinning your wheels and start building a real, actionable growth plan, let's talk.</p> <br />
          <p className="para">Book a free, 30-minute Strategy Call. This isn't a sales pitch. It's a genuine working session to see if we're a good fit and to give you immediate value, whether we work together or not.</p>
          <br />
          <a className='link1' id='growth' href="https://cal.com/harshxgrowth/chat">Book My Free Growth Strategy Call</a>



        </div>
      </div>
    </div>

  )
}

export default Home
