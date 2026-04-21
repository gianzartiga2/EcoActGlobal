// ===========================
// Scroll Animations
// ===========================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all project cards and about elements on page load
document.addEventListener('DOMContentLoaded', () => {
    const projectCards = document.querySelectorAll('.project-card');
    const aboutContent = document.querySelector('.about-content');
    const contactBoxes = document.querySelectorAll('.contact-box');

    projectCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    if (aboutContent) {
        aboutContent.style.opacity = '0';
        aboutContent.style.transform = 'translateY(20px)';
        aboutContent.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(aboutContent);
    }

    contactBoxes.forEach(box => {
        box.style.opacity = '0';
        box.style.transform = 'translateY(20px)';
        box.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(box);
    });

    // Add smooth scroll behavior enhancement
    setupSmoothScroll();

    // Add active navigation link tracking
    trackActiveNavLink();
});

// ===========================
// Smooth Scroll Enhancement
// ===========================

function setupSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            // Only preventDefault if it's actually a hash link
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });

                    closeMobileMenu();
                }
            }
        });
    });
}

// ===========================
// Mobile Sidebar Navigation
// ===========================

function openMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    document.body.classList.add('nav-open');
    if (menuToggle) {
        menuToggle.setAttribute('aria-expanded', 'true');
    }
}

function closeMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    document.body.classList.remove('nav-open');
    if (menuToggle) {
        menuToggle.setAttribute('aria-expanded', 'false');
    }
}

function setupMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navOverlay = document.querySelector('.nav-overlay');

    if (!menuToggle || !navOverlay) {
        return;
    }

    menuToggle.addEventListener('click', () => {
        if (document.body.classList.contains('nav-open')) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    });

    navOverlay.addEventListener('click', () => {
        closeMobileMenu();
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 1024) {
            closeMobileMenu();
        }
    });
}

// ===========================
// Active Navigation Tracking
// ===========================

function trackActiveNavLink() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    const observerOptions = {
        threshold: 0.3,
        rootMargin: '-50px 0px -50% 0px'
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const currentId = entry.target.getAttribute('id');
                
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${currentId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });
}

// ===========================
// Button Ripple Effect
// ===========================

document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.btn, .read-more');

    buttons.forEach(button => {
        button.addEventListener('mouseenter', function (e) {
            // Optional: Add subtle scale animation
            this.style.transform = 'scale(1.02)';
        });

        button.addEventListener('mouseleave', function (e) {
            this.style.transform = 'scale(1)';
        });
    });
});

// ===========================
// Parallax Effect (Light)
// ===========================

window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrollPosition = window.scrollY;
        hero.style.backgroundPosition = `center ${scrollPosition * 0.5}px`;
    }
});

// ===========================
// Light Animation on Cards
// ===========================

const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const glow = card.querySelector('.project-image');
        if (glow) {
            glow.style.background = `
                radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.2), var(--secondary-green))
                ,
                linear-gradient(135deg, var(--secondary-green) 0%, var(--accent-teal) 100%)
            `;
        }
    });

    card.addEventListener('mouseleave', () => {
        const glow = card.querySelector('.project-image');
        if (glow) {
            glow.style.background = 'linear-gradient(135deg, var(--secondary-green) 0%, var(--accent-teal) 100%)';
        }
    });
});

// ===========================
// Utility: Get Scroll Position
// ===========================

function getScrollPercentage() {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.scrollY / totalHeight) * 100;
    return scrolled;
}

// Optional: Create a scroll progress indicator
window.addEventListener('scroll', () => {
    const scrolled = getScrollPercentage();
    // Can be used for adding a progress bar or other scroll-based effects
    document.documentElement.style.setProperty('--scroll-percentage', scrolled + '%');
});

// ===========================
// Keyboard Navigation Enhancement
// ===========================

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close any open modals or menus in the future
        closeMobileMenu();
    }

    // Quick navigation with keyboard shortcuts
    if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
            case '1':
                document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
                break;
            case '2':
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                break;
            case '3':
                document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                break;
            case '4':
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                break;
        }
    }
});

// ===========================
// Performance: Lazy Load Images
// ===========================

if ('IntersectionObserver' in window) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => {
        imageObserver.observe(img);
    });
}

document.addEventListener('DOMContentLoaded', setupMobileMenu);

// ===========================
// Accessibility: Focus Management
// ===========================

document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

console.log('✨ Climate Change Mitigation Website loaded successfully!');

// ===========================
// Modal Functionality
// ===========================

document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('project-modal');
    const closeBtn = modal?.querySelector('.close-modal');
    const readMoreLinks = document.querySelectorAll('.read-more');
    const projectCards = document.querySelectorAll('.project-card');

    // Project data
    const projectData = {
        'Transitioning to Renewable Energy': {
            image: 'images/img1.jpg',
            description: 'The burning of fossil fuels for electricity and heat is a major source of emissions, and renewable energy helps cut that pollution by shifting power systems to clean sources.',
            details: 'Our Renewable Energy Initiative aims to accelerate the global transition to clean energy. We work with communities to install solar panels, wind turbines, and hydroelectric systems, reducing reliance on fossil fuels and creating jobs in the green energy sector.',
            objectives: [
                'Building large-scale solar farms and offshore wind turbines to replace coal plants.',
                'Using massive battery systems to store renewable energy for use when the sun isnt shining or wind isnt blowing',
                'Encouraging homeowners to install rooftop solar panels to reduce strain on the main grid.',
                'Provide training for renewable energy technicians',
                'Reduce carbon emissions by 500,000 tons annually'
            ],
            references: [
                {
                    label: 'IPCC AR6 Working Group III, Chapter 6: Energy Systems',
                    url: 'https://www.ipcc.ch/report/ar6/wg3/chapter/chapter-6/'
                },
                {
                    label: 'IPCC AR6 Working Group III, Chapter 3: Mitigation Pathways',
                    url: 'https://www.ipcc.ch/report/ar6/wg3/chapter/chapter-3/'
                }
            ]
        },
        'Energy Efficiency': {
            image: 'images/img2.jpg',
            description: 'Improving energy efficiency reduces wasted power, lowers operating costs, and cuts greenhouse gas emissions across homes, buildings, and industry.',
            details: 'Our energy efficiency program focuses on upgrading buildings, equipment, and daily energy use so communities can do the same work with less power. We support better insulation, efficient lighting, smart controls, and cleaner appliances to cut emissions while lowering costs.',
            objectives: [
                'Retrofit public buildings with efficient lighting and cooling systems',
                'Promote energy-saving appliances for homes and small businesses',
                'Lower electricity demand during peak hours through smart controls',
                'Reduce avoidable emissions by improving overall energy use'
            ],
            references: [
                {
                    label: 'UNEP: About Energy Efficiency',
                    url: 'https://www.unep.org/topics/energy/energy-efficiency/about-energy-efficiency'
                },
                {
                    label: 'U.S. Department of Energy: Energy Saver',
                    url: 'https://www.energy.gov/energysaver/energy-saver'
                }
            ]
        },
        'Ocean Conservation': {
            image: 'images/img3.webp',
            description: 'Protecting marine ecosystems and reducing pollution helps keep oceans healthy, resilient, and full of life.',
            details: 'Our ocean conservation program addresses plastic pollution, overfishing, and habitat destruction. We work to clean up beaches, reduce single-use plastics, and protect marine habitats.',
            objectives: [
                'Remove 1 million pounds of plastic from oceans',
                'Establish 50 marine protected areas',
                'Reduce plastic waste by 30% in partner communities',
                'Restore coral reefs in key locations'
            ],
            references: [
                {
                    label: 'NOAA: Marine Protected Areas',
                    url: 'https://oceanservice.noaa.gov/ecosystems/mpa/'
                },
                {
                    label: 'NOAA National Marine Protected Areas Center',
                    url: 'https://marineprotectedareas.noaa.gov/'
                }
            ]
        }
    };

    // Function to open modal
    function openProjectModal(card) {
        const title = card.querySelector('.project-title').textContent;
        const data = projectData[title];

        if (!data || !modal) {
            return;
        }

        const modalImage = document.getElementById('modal-project-image');
        modalImage.src = data.image;
        modalImage.alt = title;
        document.getElementById('modal-title').textContent = title;
        document.getElementById('modal-description').textContent = data.description || 'More information about this project is available below.';

        const references = data.references || [];
        const referenceMarkup = references.length
            ? `
            <h3 class="references-text modal-references">References</h3>
            <ul class="references-list">
                ${references.map(reference => `
                    <li><a href="${reference.url}" target="_blank" rel="noopener noreferrer">${reference.label}</a></li>
                `).join('')}
            </ul>`
            : '';

        const detailsDiv = modal.querySelector('.modal-details');
        detailsDiv.innerHTML = `
            <h3>Project Details</h3>
            <p>${data.details}</p>
            <ul>
                ${data.objectives.map(obj => `<li>${obj}</li>`).join('')}
            </ul>
            ${referenceMarkup}
        `;

        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    // Open modal with "Read more" links
    readMoreLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const card = link.closest('.project-card');
            openProjectModal(card);
        });
    });

    // Make entire project card clickable
    projectCards.forEach(card => {
        card.addEventListener('click', (e) => {
            // Don't trigger if clicking a link
            if (e.target.tagName !== 'A') {
                openProjectModal(card);
            }
        });

        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openProjectModal(card);
            }
        });
    });

    // Close modal
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
});

// ===========================
// Cause and Effect Modal
// ===========================

document.addEventListener('DOMContentLoaded', () => {
    const ceModal = document.getElementById('ce-modal');
    const ceCloseBtn = document.getElementById('ce-close');
    const ceCards = document.querySelectorAll('.cause-effect-card');

    // Cause and Effect data with icons
    const ceData = {
        'Industrial Emissions': {
            icon: 'icons/industry-solid.png',
            description: 'Factories and power plants burn fossil fuels, releasing massive amounts of CO2 and greenhouse gases into the atmosphere.',
            details: 'Industrial facilities are among the largest contributors to greenhouse gas emissions worldwide. Power generation, manufacturing, and chemical production rely heavily on fossil fuels, creating significant environmental impact.',
            points: [
                'Power plants emit hundreds of millions of tons of CO2 annually',
                'Manufacturing processes release both CO2 and other harmful gases',
                'Industrial development drives deforestation and habitat loss'
            ]
        },
        'Rising Temperatures': {
            icon: 'icons/temperature-high-solid.png',
            description: 'Increased greenhouse gases trap heat, causing global temperatures to rise significantly, altering climate patterns worldwide.',
            details: 'As CO2 and other greenhouse gases accumulate in the atmosphere, they create a heat-trapping blanket around Earth. Global average temperatures have risen about 1.1°C since pre-industrial times.',
            points: [
                'Average global temperature increased by ~1.1°C since 1900s',
                'Arctic temperatures warming twice as fast as global average',
                'Heat waves becoming more frequent, intense, and longer-lasting'
            ]
        },
        'Deforestation': {
            icon: 'icons/tree-solid.png',
            description: 'Forests are cleared for agriculture and development, reducing the planet\'s ability to absorb carbon dioxide naturally.',
            details: 'Forests are vital carbon sinks that absorb CO2 from the atmosphere. When trees are cut down or burned, this stored carbon is released, while reducing the planet\'s capacity to absorb future emissions.',
            points: [
                'About 10 billion trees are cut down annually',
                'Forests absorb approximately 2 billion tons of CO2 per year',
                'Lost forests mean reduced habitat for biodiversity'
            ]
        },
        'Sea Level Rise': {
            icon: 'icons/water-solid.png',
            description: 'Melting ice caps and glaciers cause sea levels to rise, threatening coastal communities and ecosystems.',
            details: 'Warmer global temperatures cause polar ice sheets and glaciers to melt, adding water to oceans. Additionally, warmer water expands, increasing sea levels further. This threatens millions of people in coastal areas.',
            points: [
                'Sea levels rising approximately 3.4mm per year',
                'Small island nations facing existential threats',
                'Coastal infrastructure and agricultural lands at risk'
            ]
        },
        'Transportation Emissions': {
            icon: 'icons/car-side-solid.png',
            description: 'Vehicle exhaust and aviation fuel contribute billions of tons of CO2 annually to the atmosphere.',
            details: 'Transportation accounts for roughly a quarter of global CO2 emissions. Cars, trucks, planes, and ships all depend primarily on fossil fuels, making this sector a major contributor to climate change.',
            points: [
                'Road transport emits about 6 billion tons of CO2 annually',
                'Aviation and shipping add hundreds of millions more tons',
                'Vehicle fuel inefficiency wastes resources and pollutes'
            ]
        },
        'Extreme Weather': {
            icon: 'icons/cloud-bolt-solid.png',
            description: 'Climate disruption intensifies hurricanes, droughts, floods, and other severe weather events around the globe.',
            details: 'Warming temperatures destabilize weather patterns, leading to more intense and frequent extreme weather events. These events cause billions in damages and endanger millions of lives annually.',
            points: [
                'Hurricanes becoming more intense with stronger winds',
                'Droughts lasting longer and affecting crop production',
                'Flooding events occurring in previously unaffected areas'
            ]
        }
    };

    // Open CE modal
    ceCards.forEach(card => {
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');

        card.addEventListener('click', (e) => {
            const title = card.querySelector('.card-title').textContent;
            const data = ceData[title];

            if (data) {
                const modalIcon = document.getElementById('ce-modal-icon');
                modalIcon.src = data.icon;
                modalIcon.alt = `${title} icon`;
                document.getElementById('ce-modal-title').textContent = title;
                document.getElementById('ce-modal-description').textContent = data.description;
                document.getElementById('ce-modal-details').textContent = data.details;

                const listDiv = document.getElementById('ce-modal-list');
                listDiv.innerHTML = data.points.map(point => `<li>${point}</li>`).join('');

                ceModal.style.display = 'block';
                document.body.style.overflow = 'hidden';
            }
        });

        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                card.click();
            }
        });
    });

    // Close CE modal
    if (ceCloseBtn) {
        ceCloseBtn.addEventListener('click', () => {
            ceModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }

    // Close CE modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === ceModal) {
            ceModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Close CE modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && ceModal.style.display === 'block') {
            ceModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
});
