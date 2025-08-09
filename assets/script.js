// Fade-in animation for service cards
const serviceCards = document.querySelectorAll('.service-card');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, { threshold: 0.2 });
serviceCards.forEach(card => {
    observer.observe(card);
});

// Card flip/hover animation (simple flip effect)
serviceCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.classList.add('flipped');
    });
    card.addEventListener('mouseleave', () => {
        card.classList.remove('flipped');
    });
});

// Modal popup for Learn More
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modal-body');
const closeBtn = document.querySelector('.close-btn');
const serviceDetails = {
    webdev: {
        title: 'Web Development',
        desc: 'Learn to build responsive websites and web apps using HTML, CSS, and JavaScript. Work on real-world projects and master modern web technologies.'
    },
    uiux: {
        title: 'UI/UX Design',
        desc: 'Design beautiful and user-friendly interfaces. Explore wireframing, prototyping, and usability testing to create engaging digital experiences.'
    },
    marketing: {
        title: 'Digital Marketing',
        desc: 'Develop skills in SEO, social media, and online advertising. Create campaigns that drive engagement and growth for brands.'
    },
    data: {
        title: 'Data Analysis',
        desc: 'Analyze data sets to uncover trends and insights. Use tools like Excel and Python to visualize and interpret business data.'
    },
    support: {
        title: 'Technical Support',
        desc: 'Provide assistance to users and troubleshoot technical issues. Learn problem-solving and communication skills.'
    },
    content: {
        title: 'Content Creation',
        desc: 'Write articles, blogs, and social media posts. Develop your creativity and storytelling abilities.'
    }
};
document.querySelectorAll('.learn-more').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const card = e.target.closest('.service-card');
        const key = card.getAttribute('data-service');
        modalBody.innerHTML = `<h2>${serviceDetails[key].title}</h2><p>${serviceDetails[key].desc}</p>`;
        modal.style.display = 'flex';
    });
});
closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Scroll-to-top button
const scrollBtn = document.getElementById('scrollTopBtn');
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollBtn.classList.add('show');
    } else {
        scrollBtn.classList.remove('show');
    }
});
scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Fade-in CSS class
const style = document.createElement('style');
style.innerHTML = `.fade-in { animation: fadeIn 0.8s; opacity: 1 !important; }`;
document.head.appendChild(style);
