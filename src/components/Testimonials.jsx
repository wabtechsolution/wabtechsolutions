// import { Splide, SplideSlide } from '@splidejs/react-splide';
// import '@splidejs/react-splide/css';
// import '../styles/Testimonials.css';

// const testimonials = [
//   { id: 1, review: 'The IoT project worked flawlessly during the live demo. They even helped me prepare for viva questions. 10/10.', name: 'Rohan Mehta', college: 'NIT Trichy · ECE', initials: 'RM', color: '#9333ea' },
//   { id: 2, review: "Honestly the cleanest React codebase I've ever received. Felt like a real startup product, not a college submission.", name: 'Ananya Reddy', college: 'BITS Pilani · CSE', initials: 'AR', color: '#9333ea' },
//   { id: 3, review: 'Fast, affordable and incredibly responsive on WhatsApp. They iterated on my design 4 times without complaint.', name: 'Karan Singh', college: 'DTU · IT', initials: 'KS', color: '#9333ea' },
//   { id: 4, review: 'Delivered my ML project 2 days early with full documentation. Absolutely recommend to anyone in a time crunch.', name: 'Priya Sharma', college: 'IIT Delhi · CS', initials: 'PS', color: '#7c3aed' },
//   { id: 5, review: 'The UI they built for my minor project got appreciated by my professor. Clean, responsive and well-coded.', name: 'Arjun Nair', college: 'VIT Vellore · ECE', initials: 'AN', color: '#7c3aed' },
//   { id: 6, review: 'I was skeptical at first but the final app blew me away. Backend, frontend, deployment everything was handled professionally.', name: 'Sneha Kulkarni', college: 'COEP Pune · IT', initials: 'SK', color: '#7e22ce' },
//   { id: 7, review: 'Got my e-commerce website done in just 5 days. The attention to detail in the product page UI was outstanding.', name: 'Dev Patel', college: 'SVNIT Surat · CE', initials: 'DP', color: '#7c3aed' },
//   { id: 8, review: 'They understood my requirements in one call and nailed the project. My placement demo went perfectly because of them.', name: 'Meera Iyer', college: 'PSG Tech · CSE', initials: 'MI', color: '#9333ea' },
//   { id: 9, review: 'The chatbot they integrated into my final year project was impressive. Even my guide had no complaints which never happens!', name: 'Aditya Verma', college: 'IIIT Hyderabad · AI', initials: 'AV', color: '#7c3aed' },
//   { id: 10, review: 'Super professional team. They delivered a fully responsive dashboard with real-time data. Zero bugs on submission day.', name: 'Tanvi Joshi', college: 'Manipal MIT · CSE', initials: 'TJ', color: '#7e22ce' },
// ];

// const splideOptions = {
//   type: 'loop',
//   perPage: 3,
//   perMove: 1,
//   gap: '1.5rem',
//   arrows: false,
//   pagination: false,
//   autoplay: true,
//   interval: 4500, // 2s was too fast to read a 3-line review
//   pauseOnHover: true,
//   pauseOnFocus: true,
//   label: 'Student testimonials',
//   breakpoints: {
//     1024: { perPage: 2 },
//     640: { perPage: 1, gap: '1rem' },
//   },
// };

// function Testimonials() {
//   return (
//     <section className="testimonials-section" aria-label="Student testimonials">
//       <Splide options={splideOptions}>
//         {testimonials.map((item) => (
//           <SplideSlide key={item.id}>
//             <figure className="testimonial-card">
//               <div className="card-top">
//                 <div className="stars" role="img" aria-label="5 out of 5 stars">
//                   {[1, 2, 3, 4, 5].map((star) => (
//                     <span key={star} className="star" aria-hidden="true">★</span>
//                   ))}
//                 </div>
//                 <span className="quote" aria-hidden="true">"</span>
//               </div>

//               <blockquote className="review">{item.review}</blockquote>

//               <figcaption className="author">
//                 <div className="avatar" style={{ background: item.color }} aria-hidden="true">
//                   {item.initials}
//                 </div>
//                 <div className="author-details">
//                   <p className="author-name">{item.name}</p>
//                   <p className="author-college">{item.college}</p>
//                 </div>
//               </figcaption>
//             </figure>
//           </SplideSlide>
//         ))}
//       </Splide>
//     </section>
//   );
// }

// export default Testimonials;



// import { Splide, SplideSlide } from "@splidejs/react-splide";
// import "@splidejs/react-splide/css";
// import { Star, Quote, ArrowUpRight } from "lucide-react";
// import "../styles/Testimonials.css";

// const testimonials = [
//   {
//     id: 1,
//     name: "Michael Anderson",
//     role: "Business Owner",
//     initials: "MA",
//     color: "#8b5cf6",
//     review:
//       "Crown Tech Studio transformed our ideas into a professional digital experience. The design quality, communication and attention to detail were outstanding.",
//   },
//   {
//     id: 2,
//     name: "Sarah Williams",
//     role: "Startup Founder",
//     initials: "SW",
//     color: "#ec4899",
//     review:
//       "Working with the team was a great experience. They understood our vision and created a modern website that perfectly represents our brand.",
//   },
//   {
//     id: 3,
//     name: "David Miller",
//     role: "Marketing Director",
//     initials: "DM",
//     color: "#6366f1",
//     review:
//       "Professional development, creative thinking and a smooth process. The final result exceeded our expectations in both design and functionality.",
//   },
//   {
//     id: 4,
//     name: "Emily Carter",
//     role: "Entrepreneur",
//     initials: "EC",
//     color: "#d946ef",
//     review:
//       "From the first conversation to the final delivery, everything was handled professionally. I really appreciated the team's dedication.",
//   },
//   {
//     id: 5,
//     name: "James Wilson",
//     role: "Company Director",
//     initials: "JW",
//     color: "#0ea5e9",
//     review:
//       "The website feels premium, loads smoothly and works perfectly across devices. A great team to work with.",
//   },
// ];

// const splideOptions = {
//   type: "loop",
//   perPage: 3,
//   perMove: 1,
//   gap: "24px",
//   arrows: true,
//   pagination: true,
//   autoplay: true,
//   interval: 4500,
//   speed: 800,
//   pauseOnHover: true,
//   pauseOnFocus: true,
//   breakpoints: {
//     1050: { perPage: 2 },
//     650: {
//       perPage: 1,
//       gap: "16px",
//       arrows: false,
//     },
//   },
// };

// function Testimonials() {
//   return (
//     <section className="testimonials-section">

//       <div className="testimonials-container">

//         {/* Heading */}
//         <div className="testimonials-header">

//           <div className="testimonials-heading">
//             <span className="testimonials-tag">
//               <span className="tag-dot"></span>
//               CLIENT TESTIMONIALS
//             </span>

//             <h2>
//               Don't Just Take Our Word.
//               <br />
//               <span>Hear It From Our Clients.</span>
//             </h2>

//             <p>
//               Great partnerships create great results.
//               Discover what our clients think about working with us.
//             </p>
//           </div>

//           <div className="review-summary">
//             <div className="summary-stars">
//               {[1, 2, 3, 4, 5].map((star) => (
//                 <Star key={star} size={17} fill="currentColor" />
//               ))}
//             </div>
//             <h3>Client feedback</h3>
//             <p>Quality, creativity & collaboration</p>
//           </div>

//         </div>

//         {/* Carousel */}
//         <div className="testimonials-slider">

//           <Splide
//             options={splideOptions}
//             aria-label="Client testimonials"
//           >
//             {testimonials.map((item) => (
//               <SplideSlide key={item.id}>

//                 <article className="testimonial-card">

//                   <div className="testimonial-card-top">
//                     <div className="testimonial-stars">
//                       {[1, 2, 3, 4, 5].map((star) => (
//                         <Star
//                           key={star}
//                           size={16}
//                           fill="currentColor"
//                         />
//                       ))}
//                     </div>

//                     <div className="testimonial-quote">
//                       <Quote size={25} />
//                     </div>
//                   </div>

//                   <div className="testimonial-content">
//                     <span className="review-caption">
//                       CLIENT EXPERIENCE
//                     </span>

//                     <p>{item.review}</p>
//                   </div>

//                   <div className="testimonial-author">

//                     <div
//                       className="testimonial-avatar"
//                       style={{ "--avatar-color": item.color }}
//                     >
//                       {item.initials}
//                     </div>

//                     <div className="testimonial-author-info">
//                       <h4>{item.name}</h4>
//                       <span>{item.role}</span>
//                     </div>

//                     <div className="testimonial-arrow">
//                       <ArrowUpRight size={19} />
//                     </div>

//                   </div>

//                 </article>

//               </SplideSlide>
//             ))}
//           </Splide>

//         </div>

//         <div className="testimonials-bottom">
//           <span>BUILT ON TRUST. DESIGNED FOR GROWTH.</span>
//           <div className="bottom-line"></div>
//           <span>CROWN TECH STUDIO</span>
//         </div>

//       </div>
//     </section>
//   );
// }

// export default Testimonials;



import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
import { Star, Quote, ArrowUpRight } from "lucide-react";
import "../styles/Testimonials.css";

const testimonials = [
  {
    id: 1,
    name: "Michael Anderson",
    role: "Business Owner",
    initials: "MA",
    color: "#e9e1ff",
    review:
      "The team understood our business requirements perfectly. They delivered a modern digital experience with excellent attention to detail.",
  },
  {
    id: 2,
    name: "Sarah Williams",
    role: "Startup Founder",
    initials: "SW",
    color: "#fce7f3",
    review:
      "A great experience from start to finish. The design was thoughtful, the communication was clear, and the final website exceeded our expectations.",
  },
  {
    id: 3,
    name: "David Miller",
    role: "Marketing Director",
    initials: "DM",
    color: "#dbeafe",
    review:
      "Their creativity and technical expertise made a real difference to our project. Everything was delivered with professionalism.",
  },
  {
    id: 4,
    name: "Emily Carter",
    role: "Entrepreneur",
    initials: "EC",
    color: "#dcfce7",
    review:
      "They transformed our ideas into a polished website. The entire process felt organised, collaborative and effortless.",
  },
  {
    id: 5,
    name: "James Wilson",
    role: "Company Director",
    initials: "JW",
    color: "#ffedd5",
    review:
      "A reliable team with a strong eye for detail. We really appreciated the quality of work and the smooth development process.",
  },
];

const splideOptions = {
  type: "loop",
  perPage: 3,
  perMove: 1,
  gap: "24px",
  arrows: true,
  pagination: true,
  autoplay: true,
  interval: 4500,
  speed: 800,
  pauseOnHover: true,
  pauseOnFocus: true,
  breakpoints: {
    1050: { perPage: 2 },
    650: {
      perPage: 1,
      gap: "16px",
      arrows: false,
    },
  },
};

function Testimonials() {
  return (
    <section className="testimonials-section">
      <div className="testimonials-container">

        <div className="testimonials-header">
          <div className="testimonials-heading">
            <span className="testimonials-tag">
              <span className="tag-dot"></span>
              CLIENT STORIES
            </span>

            <h2>
              Trusted Partnerships.
              <br />
              <span>Meaningful Results.</span>
            </h2>

            <p>
              We believe great digital experiences start with great
              collaboration. Here's what our clients have to say.
            </p>
          </div>

          <div className="review-summary">
            <div className="summary-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={17} fill="currentColor" />
              ))}
            </div>
            <h3>Client experiences</h3>
            <p>Built on trust and collaboration</p>
          </div>
        </div>

        <div className="testimonials-slider">
          <Splide options={splideOptions} aria-label="Client testimonials">
            {testimonials.map((item) => (
              <SplideSlide key={item.id}>
                <article className="testimonial-card">

                  <div className="testimonial-card-top">
                    <div className="testimonial-stars">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} size={15} fill="currentColor" />
                      ))}
                    </div>

                    <Quote className="testimonial-quote" size={32} />
                  </div>

                  <blockquote className="testimonial-review">
                    "{item.review}"
                  </blockquote>

                  <div className="testimonial-author">
                    <div
                      className="testimonial-avatar"
                      style={{ background: item.color }}
                    >
                      {item.initials}
                    </div>

                    <div className="testimonial-author-info">
                      <h4>{item.name}</h4>
                      <span>{item.role}</span>
                    </div>

                    <ArrowUpRight
                      className="testimonial-arrow"
                      size={20}
                    />
                  </div>

                </article>
              </SplideSlide>
            ))}
          </Splide>
        </div>

        <div className="testimonials-bottom">
          <span>GOOD WORK. GREAT RELATIONSHIPS.</span>
          <div className="bottom-line"></div>
          <span>CROWN TECH STUDIO</span>
        </div>

      </div>
    </section>
  );
}

export default Testimonials;
