import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div>
       <div class='home-div'>
        <div class='pb-5'>
          {/* <p class='home-para2'>WELCOME TO MOUNIKA PARAMEDICAL COLLEGE </p> */}
          <h1 class='home-head pb-5'>Building The Next Generation Eye Care & Paramedical Professionals</h1>
          <p class='home-para'>At Mounika Paramedical College,we combine academic excellence with real-world hospital exposure.with state of the art,labs,experienced faculty,and affliation with Renukha Multi Speciality Hospital,we ensure every student gains practical skills and carreer ready confidence.</p>
          <Link class='text-decoration-none d-flex justify-content-center mt-5' to={'/Contact'}>
          <button class='home-button'>Contact Us</button>
          </Link>
        </div>
       </div>
       <div class='home-div1'>
       <div class='row'>
        <div class='col-12 col-sm-12 col-md-4 col-lg-4 home-col mt-5'>
          <div class='d-flex justify-content-center'>
          <img src='./Images/college/cardio.jpg' alt='' height={100} width={100} class=' home-img1'/>
          </div>
          <h2 class='home-head1'>Cardiology</h2>
          <p class='home-para1'> A collection of inspirational messages for<br></br> cardiovascular warriors and survivors,<br></br> quotes from celebrities dealing with heart disease,<br></br> and facts about heart health.</p>
          <Link class='text-decoration-none' to={'/Contact'}>
          <p class='home-para1'>Learn More</p>
          </Link>
        </div>
         <div class='col-12 col-sm-12 col-md-4 col-lg-4 home-col mt-5'>
          <div class='d-flex justify-content-center'>
          <img src='./Images/college/cardio.jpg' alt='' height={100} width={100} class=' home-img1'/>
          </div>
          <h2 class='home-head1'>Cardiology</h2>
          <p class='home-para1'> A collection of inspirational messages for<br></br> cardiovascular warriors and survivors,<br></br> quotes from celebrities dealing with heart disease,<br></br> and facts about heart health.</p>
          <Link class='text-decoration-none' to={'/Contact'}>
          <p class='home-para1'>Learn More</p>
          </Link>
        </div>
         <div class='col-12 col-sm-12 col-md-4 col-lg-4 home-col mt-5'>
          <div class='d-flex justify-content-center'>
          <img src='./Images/college/cardio.jpg' alt='' height={100} width={100} class=' home-img1'/>
          </div>
          <h2 class='home-head1'>Cardiology</h2>
          <p class='home-para1'> A collection of inspirational messages for<br></br> cardiovascular warriors and survivors,<br></br> quotes from celebrities dealing with heart disease,<br></br> and facts about heart health.</p>
          <Link class='text-decoration-none' to={'/Contact'}>
          <p class='home-para1'>Learn More</p>
          </Link>
        </div>
       </div>
       <div class='row mt-5'>
        <div class='col-12 col-sm-12 col-md-4 col-lg-4 home-col mt-5'>
          <div class='d-flex justify-content-center'>
          <img src='./Images/college/cardio.jpg' alt='' height={100} width={100} class=' home-img1'/>
          </div>
          <h2 class='home-head1'>Cardiology</h2>
          <p class='home-para1'> A collection of inspirational messages for<br></br> cardiovascular warriors and survivors,<br></br> quotes from celebrities dealing with heart disease,<br></br> and facts about heart health.</p>
          <Link class='text-decoration-none' to={'/Contact'}>
          <p class='home-para1'>Learn More</p>
          </Link>
        </div>
         <div class='col-12 col-sm-12 col-md-4 col-lg-4 home-col mt-5'>
          <div class='d-flex justify-content-center'>
          <img src='./Images/college/cardio.jpg' alt='' height={100} width={100} class=' home-img1'/>
          </div>
          <h2 class='home-head1'>Cardiology</h2>
          <p class='home-para1'> A collection of inspirational messages for<br></br> cardiovascular warriors and survivors,<br></br> quotes from celebrities dealing with heart disease,<br></br> and facts about heart health.</p>
          <Link class='text-decoration-none' to={'/Contact'}>
          <p class='home-para1'>Learn More</p>
          </Link>
        </div>
         <div class='col-12 col-sm-12 col-md-4 col-lg-4 home-col mt-5'>
          <div class='d-flex justify-content-center'>
          <img src='./Images/college/cardio.jpg' alt='' height={100} width={100} class=' home-img1'/>
          </div>
          <h2 class='home-head1'>Cardiology</h2>
          <p class='home-para1'> A collection of inspirational messages for<br></br> cardiovascular warriors and survivors,<br></br> quotes from celebrities dealing with heart disease,<br></br> and facts about heart health.</p>
          <Link class='text-decoration-none' to={'/Contact'}>
          <p class='home-para1'>Learn More</p>
          </Link>
        </div>
       </div>
       </div>
       <div class='container'>
        <div class='row mt-5'>
          <div class='col-12 col-sm-12 col-md-6 col-lg-6 d-flex justify-content-center'>
            <img src='./Images/college/para1.jpg' alt='' height={365} width={300} class=' home-img '/>
          </div>
          {/* <div class='col-12 col-sm-12 col-md-4 col-lg-4 d-flex justify-content-center mt-3'>
            <img src='./Images/college/para2.jpg' alt='' height={500} width={300} class=' home-img '/>
          </div> */}
          <div class='col-12 col-sm-12 col-md-6 col-lg-6'>
            <h3 class='home-head5'>Building the Next Generation of Eye Care & Paramedical Professionals</h3>
            <p class='home-para5'> At Mounika Paramedical College, we combine academic excellence with real-world hospital exposure. With state-of-the-art labs, experienced faculty, and affiliation with Renuka Multi-Speciality Hospital, we ensure every student gains practical skills and career-ready confidence.</p>
            <h4 class='home-head5'>01 – Recognized & Approved</h4>
            <p class='home-para5'>Approved by AP State Allied Health Professions Council under the National Commission for Allied and Healthcare Professions Act.</p>
            <h4 class='home-head5'>02 – Hands-On Hospital Training</h4>
            <p class='home-para5'>Clinical exposure at Renuka Multi-Speciality Hospital (NABH-accredited) with advanced eye care, OT, and emergency care facilities.</p>
            <Link>
            <button class='home-button1'>More About us</button>
            </Link>
          </div>
        </div>
       </div>
       <div class='home-div2 mt-5'>
        <div class=''>
          <div class=''>
          <p class='home-para'>Our Services/Features</p>
          <h1 class='d-flex justify-content-center home-head3'>Umnmatched Excellence Health Care Services & Features</h1>
          </div>
          <div class=''>
          <p class='d-flex justify-content-center home-para3'> A collection of inspirational messages for cardiovascular warriors and survivors,<br></br> quotes from celebrities dealing with heart disease, and facts about heart health.</p>
          </div>
        </div>
        <div class=''>
        <div class='row'>
        <div class='col-12 col-sm-12 col-md-4 col-lg-4 home-col mt-5'>
          {/* <img src='./Images/college/cardio.jpg' alt='' height={100} width={100} class=' home-img d-flex justify-content-center'/> */}
          <h2 class='home-head1'>Cardiology</h2>
          <p class='home-para1'> A collection of inspirational messages for<br></br> cardiovascular warriors and survivors,<br></br> quotes from celebrities dealing with heart disease,<br></br> and facts about heart health.</p>
          <Link class='text-decoration-none' to={'/Contact'}>
          <p class='home-para1'>Learn More</p>
          </Link>
        </div>
         <div class='col-12 col-sm-12 col-md-4 col-lg-4 home-col mt-5'>
          {/* <img src='./Images/college/cardio.jpg' alt='' height={100} width={100} class=' home-img d-flex justify-content-center'/> */}
          <h2 class='home-head1'>Cardiology</h2>
          <p class='home-para1'> A collection of inspirational messages for<br></br> cardiovascular warriors and survivors,<br></br> quotes from celebrities dealing with heart disease,<br></br> and facts about heart health.</p>
          <Link class='text-decoration-none' to={'/Contact'}>
          <p class='home-para1'>Learn More</p>
          </Link>
        </div>
         <div class='col-12 col-sm-12 col-md-4 col-lg-4 home-col mt-5'>
          {/* <img src='./Images/college/cardio.jpg' alt='' height={100} width={100} class=' home-img d-flex justify-content-center'/> */}
          <h2 class='home-head1'>Cardiology</h2>
          <p class='home-para1'> A collection of inspirational messages for<br></br> cardiovascular warriors and survivors,<br></br> quotes from celebrities dealing with heart disease,<br></br> and facts about heart health.</p>
          <Link class='text-decoration-none' to={'/Contact'}>
          <p class='home-para1'>Learn More</p>
          </Link>
        </div>
       </div>
        </div>
       </div>
       <div class="testimonial-wrapper d-flex justify-content-center">
         <div class="testimonial-track">
          <div class='row'>
            <div class='col-12 col-sm-12 col-md-4 col-lg-4 pb-3'>
            <div class="testimonial">
            <img src="./Images/college/img3.jpeg" alt="" class='patient-img' />
            <p class='para d-flex justify-content-center'>"Amazing service and friendly staff!"
            "Amazing service and friendly staff!"
            "Amazing service and friendly staff!"
            "Amazing service and friendly staff!"</p>
            <h4>- John Doe</h4>
            </div>
            </div>
            <div class='col-12 col-sm-12 col-md-4 col-lg-4 pb-3'>
            <div class="testimonial">
            <img src="./Images/college/img3.jpeg" alt="" class='patient-img' />
            <p class='para d-flex justify-content-center'>"Amazing service and friendly staff!"
            "Amazing service and friendly staff!"
            "Amazing service and friendly staff!"
            "Amazing service and friendly staff!"</p>
            <h4>- John Doe</h4>
            </div>
            </div>
          <div class='col-12 col-sm-12 col-md-4 col-lg-4 pb-3'>
            <div class="testimonial">
            <img src="./Images/college/img3.jpeg" alt="" class='patient-img' />
            <p class='para d-flex justify-content-center'>"Amazing service and friendly staff!"
            "Amazing service and friendly staff!"
            "Amazing service and friendly staff!"
            "Amazing service and friendly staff!"</p>
            <h4>- John Doe</h4>
            </div>
            </div>
          </div>
  </div>
       </div>


    </div>
  )
}

export default Home