import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/react-splide/css';
import '../styles/Testimonials.css';

const testimonials = [
  { id: 1, review: 'The IoT project worked flawlessly during the live demo. They even helped me prepare for viva questions. 10/10.', name: 'Rohan Mehta', college: 'NIT Trichy · ECE', initials: 'RM', color: '#9333ea' },
  { id: 2, review: "Honestly the cleanest React codebase I've ever received. Felt like a real startup product, not a college submission.", name: 'Ananya Reddy', college: 'BITS Pilani · CSE', initials: 'AR', color: '#9333ea' },
  { id: 3, review: 'Fast, affordable and incredibly responsive on WhatsApp. They iterated on my design 4 times without complaint.', name: 'Karan Singh', college: 'DTU · IT', initials: 'KS', color: '#9333ea' },
  { id: 4, review: 'Delivered my ML project 2 days early with full documentation. Absolutely recommend to anyone in a time crunch.', name: 'Priya Sharma', college: 'IIT Delhi · CS', initials: 'PS', color: '#7c3aed' },
  { id: 5, review: 'The UI they built for my minor project got appreciated by my professor. Clean, responsive and well-coded.', name: 'Arjun Nair', college: 'VIT Vellore · ECE', initials: 'AN', color: '#7c3aed' },
  { id: 6, review: 'I was skeptical at first but the final app blew me away. Backend, frontend, deployment everything was handled professionally.', name: 'Sneha Kulkarni', college: 'COEP Pune · IT', initials: 'SK', color: '#7e22ce' },
  { id: 7, review: 'Got my e-commerce website done in just 5 days. The attention to detail in the product page UI was outstanding.', name: 'Dev Patel', college: 'SVNIT Surat · CE', initials: 'DP', color: '#7c3aed' },
  { id: 8, review: 'They understood my requirements in one call and nailed the project. My placement demo went perfectly because of them.', name: 'Meera Iyer', college: 'PSG Tech · CSE', initials: 'MI', color: '#9333ea' },
  { id: 9, review: 'The chatbot they integrated into my final year project was impressive. Even my guide had no complaints which never happens!', name: 'Aditya Verma', college: 'IIIT Hyderabad · AI', initials: 'AV', color: '#7c3aed' },
  { id: 10, review: 'Super professional team. They delivered a fully responsive dashboard with real-time data. Zero bugs on submission day.', name: 'Tanvi Joshi', college: 'Manipal MIT · CSE', initials: 'TJ', color: '#7e22ce' },
];

const splideOptions = {
  type: 'loop',
  perPage: 3,
  perMove: 1,
  gap: '1.5rem',
  arrows: false,
  pagination: false,
  autoplay: true,
  interval: 4500, // 2s was too fast to read a 3-line review
  pauseOnHover: true,
  pauseOnFocus: true,
  label: 'Student testimonials',
  breakpoints: {
    1024: { perPage: 2 },
    640: { perPage: 1, gap: '1rem' },
  },
};

function Testimonials() {
  return (
    <section className="testimonials-section" aria-label="Student testimonials">
      <Splide options={splideOptions}>
        {testimonials.map((item) => (
          <SplideSlide key={item.id}>
            <figure className="testimonial-card">
              <div className="card-top">
                <div className="stars" role="img" aria-label="5 out of 5 stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star} className="star" aria-hidden="true">★</span>
                  ))}
                </div>
                <span className="quote" aria-hidden="true">"</span>
              </div>

              <blockquote className="review">{item.review}</blockquote>

              <figcaption className="author">
                <div className="avatar" style={{ background: item.color }} aria-hidden="true">
                  {item.initials}
                </div>
                <div className="author-details">
                  <p className="author-name">{item.name}</p>
                  <p className="author-college">{item.college}</p>
                </div>
              </figcaption>
            </figure>
          </SplideSlide>
        ))}
      </Splide>
    </section>
  );
}

export default Testimonials;
