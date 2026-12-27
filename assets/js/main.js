/**
 * SHUBHAKRUTH MEDICAL GENETICS PVT. LTD. - ENHANCED JAVASCRIPT & UI/UX ENGINE
 * Predict | Prevent | Treat Disease
 * Incorporated April 2022 | Health City, Visakhapatnam | Incubated at VFSTR TBI Council
 * Strictly Lucide Icons - Zero Emojis
 */

document.addEventListener('DOMContentLoaded', () => {
  // Helper for safe element text setting
  const setElemText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  // Helper for safe element style setting
  const setElemStyle = (id, prop, val) => {
    const el = document.getElementById(id);
    if (el) el.style.setProperty(prop, val);
  };

  // 0. Initialize Lucide Icons
  const initLucide = () => {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  };
  initLucide();

  // 1. Site Preloader Fadeout
  const preloader = document.getElementById('sitePreloader');
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        preloader.classList.add('fade-out');
      }, 350);
    });
    // Fallback timer
    setTimeout(() => {
      preloader.classList.add('fade-out');
    }, 1200);
  }

  // 2. Sticky Navigation & Header Shadows (Logo color remains consistent)
  const siteHeader = document.querySelector('.site-header');
  if (siteHeader) {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        siteHeader.classList.add('scrolled');
      } else {
        siteHeader.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Execute on initial load
  }

  // Active Link Highlighter in Navigation
  const normalizeRoute = (path) => {
    if (!path) return '/';
    let clean = path.split('#')[0].split('?')[0].replace(/\/+$/, '');
    clean = clean.replace(/\/index\.(html|php)$/i, '').replace(/\.(html|php)$/i, '');
    return clean === '' ? '/' : (clean.startsWith('/') ? clean : '/' + clean);
  };
  const currentRoute = normalizeRoute(window.location.pathname);
  document.querySelectorAll('.nav-link').forEach(link => {
    const linkHref = link.getAttribute('href') || '';
    if (linkHref.startsWith('http://') || linkHref.startsWith('https://') || linkHref.startsWith('mailto:') || linkHref.startsWith('tel:') || linkHref.startsWith('#')) {
      return;
    }
    if (normalizeRoute(linkHref) === currentRoute) {
      link.classList.add('active');
    }
  });

  // 3. Mobile Navigation Drawer
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('active');
      navMenu.classList.toggle('open');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navMenu.classList.remove('open');
      });
    });
  }

  // 4. Floating Action Dock & Scroll Progress Ring
  const scrollProgressBtn = document.getElementById('scrollProgressBtn');
  const progressRingCircle = document.querySelector('.progress-ring-circle');

  if (scrollProgressBtn) {
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) : 0;

      if (scrollTop > 250) {
        scrollProgressBtn.classList.add('visible');
      } else {
        scrollProgressBtn.classList.remove('visible');
      }

      if (progressRingCircle) {
        const circumference = 138; // 2 * PI * 22
        const offset = circumference - (scrollPercent * circumference);
        progressRingCircle.style.strokeDashoffset = offset;
      }
    });

    scrollProgressBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 5. Stats Counter Animation using Intersection Observer
  const statNumbers = document.querySelectorAll('.stat-number');
  let animatedStats = false;

  const animateCounters = () => {
    statNumbers.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target'), 10);
      if (isNaN(target)) return;
      const prefix = stat.getAttribute('data-prefix') || '';
      const suffix = stat.getAttribute('data-suffix') || '';
      const duration = 1800;
      const startTime = performance.now();

      const updateCounter = (currentTime) => {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const currentValue = Math.floor(easeProgress * target);

        stat.textContent = `${prefix}${currentValue.toLocaleString('en-US')}${suffix}`;

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          stat.textContent = `${prefix}${target.toLocaleString('en-US')}${suffix}`;
        }
      };

      requestAnimationFrame(updateCounter);
    });
  };

  const statsSection = document.querySelector('.stats-bar-section');
  if (statsSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !animatedStats) {
          animatedStats = true;
          animateCounters();
        }
      });
    }, { threshold: 0.2 });

    observer.observe(statsSection);
  }

  // 6. Testimonials Carousel
  const testimonials = [
    {
      quote: "The team at Shubhakruth Medical Genetics guided us with care and clarity. Their testing and genetic counselling gave our family confidence for our next steps.",
      author: "A Grateful Parent, Visakhapatnam"
    },
    {
      quote: "Reliable reports, stringent ACMG variant classification, and swift turnaround time. SMGPL is an indispensable clinical partner in precision genetics.",
      author: "Senior Pediatrician & Neonatologist, Visakhapatnam"
    },
    {
      quote: "Precision oncology NGS testing delivered right here in Vizag. Their actionable reports and somatic profiling have significantly optimized patient outcomes.",
      author: "Consulting Medical Oncologist, Health City Vizag"
    },
    {
      quote: "Early prenatal screening gave us profound peace of mind. The genetic counselors explained every finding with deep empathy and scientific clarity.",
      author: "Expecting Mother, Andhra Pradesh"
    }
  ];

  let currentTestimonialIndex = 0;
  const card1 = document.getElementById('testimonial-card-1');
  const card2 = document.getElementById('testimonial-card-2');
  const prevBtn = document.getElementById('prevTestimonial');
  const nextBtn = document.getElementById('nextTestimonial');

  const updateTestimonials = () => {
    if (!card1 || !card2) return;
    card1.style.opacity = '0';
    card2.style.opacity = '0';

    setTimeout(() => {
      const first = testimonials[currentTestimonialIndex];
      const second = testimonials[(currentTestimonialIndex + 1) % testimonials.length];

      const q1 = card1.querySelector('.testimonial-quote-text');
      const a1 = card1.querySelector('.testimonial-author');
      if (q1) q1.textContent = first.quote;
      if (a1) a1.textContent = first.author;

      const q2 = card2.querySelector('.testimonial-quote-text');
      const a2 = card2.querySelector('.testimonial-author');
      if (q2) q2.textContent = second.quote;
      if (a2) a2.textContent = second.author;

      card1.style.opacity = '1';
      card2.style.opacity = '1';
      initLucide();
    }, 200);
  };

  if (nextBtn && prevBtn) {
    nextBtn.addEventListener('click', () => {
      currentTestimonialIndex = (currentTestimonialIndex + 2) % testimonials.length;
      updateTestimonials();
    });

    prevBtn.addEventListener('click', () => {
      currentTestimonialIndex = (currentTestimonialIndex - 2 + testimonials.length) % testimonials.length;
      updateTestimonials();
    });
  }

  // 7. Universal Modal Management
  const modalOverlays = document.querySelectorAll('.modal-overlay');
  
  window.openModal = (modalId) => {
    if (modalId === 'modal-consult') {
      modalId = 'modal-book-test';
      const select = document.getElementById('booking-test-select');
      if (select) {
        select.value = 'Clinical Genetic Counseling Session';
      }
    }
    const modal = document.getElementById(modalId);
    if (modal) {
      if (modalId === 'modal-book-test' && typeof window.resetAppointmentModal === 'function') {
        window.resetAppointmentModal();
      }
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
      initLucide();
    }
  };

  window.closeModal = (modal) => {
    if (typeof modal === 'string') {
      modal = document.getElementById(modal);
    }
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  document.querySelectorAll('.modal-close-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal-overlay');
      window.closeModal(modal);
    });
  });

  modalOverlays.forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        window.closeModal(overlay);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      modalOverlays.forEach(overlay => {
        if (overlay.classList.contains('active')) {
          window.closeModal(overlay);
        }
      });
    }
  });

  document.querySelectorAll('[data-open-modal]').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const targetModalId = trigger.getAttribute('data-open-modal');
      window.openModal(targetModalId);
    });
  });

  // 8. Master Genetic Test Database
  const allGeneticTests = [
    {
      id: 'SMG-WES-01',
      title: 'Whole Exome Sequencing (WES Trio / Solo)',
      category: 'rare-diseases',
      categoryLabel: 'Rare Diseases & Pediatrics',
      method: 'Next-Generation Sequencing (Illumina NovaSeq)',
      sample: '3-5 ml EDTA Whole Blood',
      sampleType: 'blood',
      tat: '14-18 Days',
      tatRange: 'medium',
      description: 'Sequences the coding regions of ~20,000 human genes with >100x mean coverage. Gold standard for undiagnosed neurodevelopmental, metabolic, and syndromic conditions.',
      genes: '20,000+ Genes (Complete Exome)',
      price: 'INR 25,000'
    },
    {
      id: 'SMG-CES-02',
      title: 'Clinical Exome Sequencing (CES)',
      category: 'rare-diseases',
      categoryLabel: 'Rare Diseases & Pediatrics',
      method: 'Targeted NGS (6,500+ Disease-Associated Genes)',
      sample: '3 ml EDTA Whole Blood',
      sampleType: 'blood',
      tat: '12-15 Days',
      tatRange: 'medium',
      description: 'Focused analysis covering over 6,500 medically relevant OMIM disease genes. Ideal first-line NGS test for clinically heterogeneous presentations.',
      genes: '6,500+ OMIM Curated Genes',
      price: 'INR 18,000'
    },
    {
      id: 'SMG-NIPT-01',
      title: 'Non-Invasive Prenatal Testing (NIPT Comprehensive)',
      category: 'prenatal',
      categoryLabel: 'Prenatal & Reproductive',
      method: 'Cell-Free Fetal DNA (cfDNA) NGS',
      sample: '10 ml Maternal Blood in Streck BCT Tube',
      sampleType: 'blood',
      tat: '7-9 Days',
      tatRange: 'fast',
      description: 'Screens for Trisomy 21 (Down Syndrome), 18 (Edwards), 13 (Patau), Sex Chromosome Aneuploidies (Turner, Klinefelter) and 5 microdeletion syndromes as early as 9 weeks.',
      genes: 'Chromosomes 21, 18, 13, X, Y & Microdeletions',
      price: 'INR 14,500'
    },
    {
      id: 'SMG-CMA-01',
      title: 'Chromosomal Microarray (CMA 750K / CytoScan HD)',
      category: 'cytogenetics',
      categoryLabel: 'Cytogenetics & Microarray',
      method: 'High-Density Oligo-SNP Microarray',
      sample: '3 ml EDTA Blood / Amniotic Fluid / CVS',
      sampleType: 'amniotic',
      tat: '10-12 Days',
      tatRange: 'medium',
      description: 'Detects microscopic copy number variations (CNVs), sub-microscopic microdeletions, microduplications, and loss of heterozygosity (LOH) with sub-kilobase resolution.',
      genes: 'Genome-wide 750,000+ Probes',
      price: 'INR 15,000'
    },
    {
      id: 'SMG-BRCA-01',
      title: 'Hereditary Breast & Ovarian Cancer Panel (HBOC)',
      category: 'oncology',
      categoryLabel: 'Hereditary Oncology',
      method: 'Targeted NGS + MLPA (CNV Detection)',
      sample: '3-4 ml EDTA Whole Blood',
      sampleType: 'blood',
      tat: '10-14 Days',
      tatRange: 'medium',
      description: 'Full exon sequencing and large rearrangement analysis of BRCA1, BRCA2, PALB2, TP53, PTEN, CDH1, CHEK2, and ATM for genetic cancer risk stratification.',
      genes: 'BRCA1, BRCA2, PALB2, TP53 + 12 High-Risk Genes',
      price: 'INR 16,500'
    },
    {
      id: 'SMG-ONCO-02',
      title: 'Comprehensive Somatic Solid Tumor NGS Panel',
      category: 'oncology',
      categoryLabel: 'Hereditary Oncology',
      method: 'Targeted Deep NGS (500x Coverage)',
      sample: 'FFPE Tissue Block (Min 20% Tumor Nuclei)',
      sampleType: 'ffpe',
      tat: '14-16 Days',
      tatRange: 'medium',
      description: 'Identifies actionable SNVs, Indels, CNVs, and RNA fusions in 52+ driver oncogenes (EGFR, KRAS, BRAF, ALK, ROS1, RET, NTRK) to direct targeted and immunotherapy regimens.',
      genes: '52 Hotspot & Fusion Oncogenes',
      price: 'INR 32,000'
    },
    {
      id: 'SMG-CARRIER-01',
      title: 'Couple Expanded Carrier Screening Panel (500+ Genes)',
      category: 'prenatal',
      categoryLabel: 'Prenatal & Reproductive',
      method: 'Targeted NGS + Gap-PCR / MLPA',
      sample: '3 ml EDTA Blood from Both Partners',
      sampleType: 'blood',
      tat: '14-18 Days',
      tatRange: 'medium',
      description: 'Comprehensive screening for over 500 autosomal recessive and X-linked genetic disorders, including Thalassemia, Spinal Muscular Atrophy (SMN1), Cystic Fibrosis (CFTR), and CAH.',
      genes: '500+ Recessive / X-Linked Genes',
      price: 'INR 22,000'
    },
    {
      id: 'SMG-CARDIO-01',
      title: 'Inherited Cardiomyopathy & Arrhythmia Panel',
      category: 'cardio-neuro',
      categoryLabel: 'Cardiogenetics & Neurogenetics',
      method: 'Targeted NGS Panel (120+ Genes)',
      sample: '3-5 ml EDTA Whole Blood',
      sampleType: 'blood',
      tat: '14-16 Days',
      tatRange: 'medium',
      description: 'Evaluates genetic causes of Hypertrophic Cardiomyopathy (HCM), Dilated Cardiomyopathy (DCM), Long QT Syndrome, Brugada Syndrome, and Arrhythmogenic Right Ventricular Cardiomyopathy (ARVC).',
      genes: '120+ Cardiac Ion Channel & Sarcomere Genes',
      price: 'INR 19,500'
    },
    {
      id: 'SMG-NEURO-01',
      title: 'Neuromuscular & Neurodegenerative Disease Panel',
      category: 'cardio-neuro',
      categoryLabel: 'Cardiogenetics & Neurogenetics',
      method: 'Targeted NGS + Repeat Expansion PCR',
      sample: '3-5 ml EDTA Whole Blood',
      sampleType: 'blood',
      tat: '14-18 Days',
      tatRange: 'medium',
      description: 'Covers Limb-Girdle Muscular Dystrophy, Charcot-Marie-Tooth neuropathy, Spinocerebellar Ataxias (SCA), ALS, and Early-Onset Parkinsonism.',
      genes: '180+ Neurogenetics Genes',
      price: 'INR 21,000'
    },
    {
      id: 'SMG-PGX-01',
      title: 'Comprehensive Pharmacogenomics (PGx) Panel',
      category: 'pharmacogenomics',
      categoryLabel: 'Pharmacogenomics',
      method: 'Targeted Genotyping & NGS',
      sample: '2-3 ml EDTA Blood / Buccal Swab',
      sampleType: 'saliva',
      tat: '7-10 Days',
      tatRange: 'fast',
      description: 'Analyzes CYP2D6, CYP2C19, CYP2C9, VKORC1, SLCO1B1, TPMT, and DPYD to predict individual drug efficacy, dosing requirements, and adverse drug reaction vulnerabilities across 150+ medications.',
      genes: '25+ Key Drug Metabolism Genes',
      price: 'INR 11,000'
    },
    {
      id: 'SMG-KARYO-01',
      title: 'High-Resolution Chromosomal Karyotyping (G-Banding)',
      category: 'cytogenetics',
      categoryLabel: 'Cytogenetics & Microarray',
      method: 'Standard G-Banding (550+ Band Level)',
      sample: '5 ml Heparin Blood / Amniotic Fluid',
      sampleType: 'blood',
      tat: '10-14 Days',
      tatRange: 'medium',
      description: 'Visualizes numerical and structural chromosomal rearrangements, balanced/unbalanced translocations, inversions, and marker chromosomes in recurrent pregnancy loss and infertility.',
      genes: 'All 46 Human Chromosomes',
      price: 'INR 3,500'
    },
    {
      id: 'SMG-SANGER-01',
      title: 'Sanger Sequencing & Familial Variant Confirmation',
      category: 'rare-diseases',
      categoryLabel: 'Rare Diseases & Pediatrics',
      method: 'Automated Capillary Electrophoresis (ABI 3500)',
      sample: '2 ml EDTA Blood / Purified PCR Product',
      sampleType: 'blood',
      tat: '5-7 Days',
      tatRange: 'fast',
      description: 'The gold-standard reference method for point mutation confirmation, familial segregation analysis, and prenatal validation of known pathogenic variants.',
      genes: 'Specific Target Exon / Mutation Site',
      price: 'INR 4,500'
    }
  ];

  // 9. Interactive Test Catalog Directory & Multi-Facet Filtering
  const testDirectoryGrid = document.getElementById('testDirectoryGrid');
  const testSearchInput = document.getElementById('testSearchInput');
  const categoryFilters = document.querySelectorAll('.category-filter-btn');
  const sampleFilterSelect = document.getElementById('sampleFilterSelect');
  const tatFilterSelect = document.getElementById('tatFilterSelect');
  const testCountBadge = document.getElementById('testResultCount');

  const renderTestGrid = (tests) => {
    if (!testDirectoryGrid) return;
    testDirectoryGrid.innerHTML = '';

    if (testCountBadge) {
      testCountBadge.textContent = `${tests.length} Tests Available`;
    }

    if (tests.length === 0) {
      testDirectoryGrid.innerHTML = `
        <div class="col-span-full py-16 text-center bg-white rounded-3xl border border-dashed border-gray-300 p-8 shadow-sm">
          <div class="w-16 h-16 bg-brand-tint rounded-2xl flex items-center justify-center mx-auto mb-4 text-brand-orange border border-orange-200">
            <i data-lucide="search-x" class="w-8 h-8"></i>
          </div>
          <h3 class="text-xl font-bold text-brand-black mb-2">No tests match your criteria</h3>
          <p class="text-gray-500 max-w-md mx-auto mb-6 text-xs sm:text-sm">Can't find the specific gene panel or assay? Contact our clinical geneticists directly for custom panel design and specialty testing.</p>
          <button onclick="window.openModal('modal-consult')" class="px-6 py-2.5 bg-brand-orange text-white font-bold text-xs rounded-xl hover:bg-orange-600 transition shadow flex items-center gap-2 mx-auto">
            <i data-lucide="message-square-plus" class="w-4 h-4"></i>
            <span>Request Custom Assay Consult</span>
          </button>
        </div>
      `;
      initLucide();
      return;
    }

    tests.forEach(test => {
      const card = document.createElement('div');
      card.className = 'bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1';
      card.innerHTML = `
        <div>
          <div class="flex items-center justify-between mb-3">
            <span class="px-3 py-1 bg-brand-tint text-brand-orange text-xs font-bold rounded-full uppercase tracking-wider">${test.categoryLabel}</span>
            <span class="text-xs font-mono text-gray-400 font-semibold">${test.id}</span>
          </div>
          <h3 class="text-lg font-bold text-brand-black group-hover:text-brand-orange transition-colors mb-2 leading-snug">${test.title}</h3>
          <p class="text-xs text-gray-600 mb-4 line-clamp-2 leading-relaxed">${test.description}</p>
          
          <div class="bg-gray-50 rounded-xl p-3.5 space-y-2 text-xs mb-5 border border-gray-100">
            <div class="flex items-center text-gray-700">
              <span class="w-20 font-bold text-gray-900 shrink-0">Method:</span>
              <span class="truncate">${test.method}</span>
            </div>
            <div class="flex items-center text-gray-700">
              <span class="w-20 font-bold text-gray-900 shrink-0">Sample:</span>
              <span class="truncate">${test.sample}</span>
            </div>
            <div class="flex items-center text-gray-700">
              <span class="w-20 font-bold text-gray-900 shrink-0">TAT:</span>
              <span class="text-brand-orange font-bold">${test.tat}</span>
            </div>
          </div>
        </div>

        <div class="flex items-center gap-2 pt-3 border-t border-gray-100">
          <button onclick="window.showTestDetailModal('${test.id}')" class="flex-1 py-2.5 px-3 bg-gray-100 hover:bg-gray-200 text-brand-black text-xs font-bold rounded-xl transition text-center flex items-center justify-center gap-1.5">
            <i data-lucide="info" class="w-3.5 h-3.5"></i>
            <span>Details</span>
          </button>
          <button onclick="window.bookSpecificTest('${test.id}', '${test.title.replace(/'/g, "\\'")}')" class="flex-1 py-2.5 px-3 bg-brand-orange hover:bg-orange-600 text-white text-xs font-bold rounded-xl transition shadow-sm text-center flex items-center justify-center gap-1.5">
            <i data-lucide="calendar-check" class="w-3.5 h-3.5"></i>
            <span>Book Test</span>
          </button>
        </div>
      `;
      testDirectoryGrid.appendChild(card);
    });
    initLucide();
  };

  if (testDirectoryGrid) {
    renderTestGrid(allGeneticTests);

    let activeCategory = 'all';

    const filterTests = () => {
      const query = (testSearchInput ? testSearchInput.value.toLowerCase().trim() : '');
      const sampleFilter = sampleFilterSelect ? sampleFilterSelect.value : 'all';
      const tatFilter = tatFilterSelect ? tatFilterSelect.value : 'all';

      const filtered = allGeneticTests.filter(test => {
        const matchesCategory = (activeCategory === 'all' || test.category === activeCategory);
        const matchesSample = (sampleFilter === 'all' || test.sampleType === sampleFilter || (sampleFilter === 'amniotic' && test.sample.toLowerCase().includes('amniotic')));
        const matchesTat = (tatFilter === 'all' || test.tatRange === tatFilter);
        const matchesQuery = !query || 
          test.title.toLowerCase().includes(query) || 
          test.description.toLowerCase().includes(query) ||
          test.genes.toLowerCase().includes(query) ||
          test.id.toLowerCase().includes(query) ||
          test.method.toLowerCase().includes(query);

        return matchesCategory && matchesSample && matchesTat && matchesQuery;
      });
      renderTestGrid(filtered);
    };

    if (testSearchInput) testSearchInput.addEventListener('input', filterTests);
    if (sampleFilterSelect) sampleFilterSelect.addEventListener('change', filterTests);
    if (tatFilterSelect) tatFilterSelect.addEventListener('change', filterTests);

    categoryFilters.forEach(btn => {
      btn.addEventListener('click', () => {
        categoryFilters.forEach(b => {
          b.classList.remove('bg-brand-orange', 'text-white');
          b.classList.add('bg-white', 'text-gray-700');
        });
        btn.classList.add('bg-brand-orange', 'text-white');
        btn.classList.remove('bg-white', 'text-gray-700');
        activeCategory = btn.getAttribute('data-category');
        filterTests();
      });
    });
  }

  // 10. Test Details Modal Helper
  window.showTestDetailModal = (testId) => {
    const test = allGeneticTests.find(t => t.id === testId);
    if (!test) return;

    const modal = document.getElementById('modal-test-details');
    if (modal) {
      const titleEl = modal.querySelector('#detail-title');
      const tagEl = modal.querySelector('#detail-tagline');
      const descEl = modal.querySelector('#detail-desc');
      const sampleEl = modal.querySelector('#detail-sample');
      const tatEl = modal.querySelector('#detail-tat');
      const methodEl = modal.querySelector('#detail-method');
      const genesEl = modal.querySelector('#detail-genes');

      if (titleEl) titleEl.textContent = test.title;
      if (tagEl) tagEl.textContent = `${test.id} • ${test.categoryLabel}`;
      if (descEl) descEl.textContent = test.description;
      if (sampleEl) sampleEl.textContent = test.sample;
      if (tatEl) tatEl.textContent = test.tat;
      if (methodEl) methodEl.textContent = test.method;
      if (genesEl) genesEl.textContent = test.genes;

      const bookBtn = modal.querySelector('#detail-book-btn');
      if (bookBtn) {
        bookBtn.onclick = () => {
          window.closeModal(modal);
          window.bookSpecificTest(test.id, test.title);
        };
      }

      window.openModal('modal-test-details');
    }
  };

  window.bookSpecificTest = (testId, testTitle) => {
    window.openModal('modal-book-test');
    const select = document.getElementById('booking-test-select');
    if (select) {
      let found = false;
      for (let opt of select.options) {
        if (opt.value === testId || opt.text.includes(testTitle)) {
          select.value = opt.value;
          found = true;
          break;
        }
      }
      if (!found) {
        const newOpt = new Option(testTitle, testId, true, true);
        select.add(newOpt);
      }
    }
  };

  // 11. Interactive Diagnostic Test Finder Wizard
  const wizardState = {
    step: 1,
    domain: 'prenatal',
    context: 'screening',
    urgency: 'standard'
  };

  window.selectWizardDomain = (domain) => {
    wizardState.domain = domain;
    document.querySelectorAll('.wizard-domain-card').forEach(card => {
      if (card.getAttribute('data-domain') === domain) {
        card.classList.add('border-brand-orange', 'bg-brand-tint/60', 'ring-2', 'ring-brand-orange/30');
        card.classList.remove('border-gray-200', 'bg-white');
      } else {
        card.classList.remove('border-brand-orange', 'bg-brand-tint/60', 'ring-2', 'ring-brand-orange/30');
        card.classList.add('border-gray-200', 'bg-white');
      }
    });
  };

  window.selectWizardContext = (ctx) => {
    wizardState.context = ctx;
    document.querySelectorAll('.wizard-context-card').forEach(card => {
      if (card.getAttribute('data-context') === ctx) {
        card.classList.add('border-brand-orange', 'bg-brand-tint/60', 'ring-2', 'ring-brand-orange/30');
        card.classList.remove('border-gray-200', 'bg-white');
      } else {
        card.classList.remove('border-brand-orange', 'bg-brand-tint/60', 'ring-2', 'ring-brand-orange/30');
        card.classList.add('border-gray-200', 'bg-white');
      }
    });
  };

  window.nextWizardStep = () => {
    if (wizardState.step === 1) {
      wizardState.step = 2;
      const s1 = document.getElementById('wizard-step-1');
      const s2 = document.getElementById('wizard-step-2');
      if (s1) s1.classList.add('hidden');
      if (s2) s2.classList.remove('hidden');
      setElemStyle('wizard-progress-bar', 'width', '66%');
      setElemText('wizard-step-badge', 'Step 2 of 3: Clinical Context');
    } else if (wizardState.step === 2) {
      wizardState.step = 3;
      const s2 = document.getElementById('wizard-step-2');
      const s3 = document.getElementById('wizard-step-3');
      if (s2) s2.classList.add('hidden');
      if (s3) s3.classList.remove('hidden');
      setElemStyle('wizard-progress-bar', 'width', '100%');
      setElemText('wizard-step-badge', 'Step 3 of 3: Recommended Assay');
      calculateWizardRecommendation();
    }
    initLucide();
  };

  window.prevWizardStep = () => {
    if (wizardState.step === 2) {
      wizardState.step = 1;
      const s2 = document.getElementById('wizard-step-2');
      const s1 = document.getElementById('wizard-step-1');
      if (s2) s2.classList.add('hidden');
      if (s1) s1.classList.remove('hidden');
      setElemStyle('wizard-progress-bar', 'width', '33%');
      setElemText('wizard-step-badge', 'Step 1 of 3: Specialty Domain');
    } else if (wizardState.step === 3) {
      wizardState.step = 2;
      const s3 = document.getElementById('wizard-step-3');
      const s2 = document.getElementById('wizard-step-2');
      if (s3) s3.classList.add('hidden');
      if (s2) s2.classList.remove('hidden');
      setElemStyle('wizard-progress-bar', 'width', '66%');
      setElemText('wizard-step-badge', 'Step 2 of 3: Clinical Context');
    }
    initLucide();
  };

  window.resetWizard = () => {
    wizardState.step = 1;
    const s3 = document.getElementById('wizard-step-3');
    const s2 = document.getElementById('wizard-step-2');
    const s1 = document.getElementById('wizard-step-1');
    if (s3) s3.classList.add('hidden');
    if (s2) s2.classList.add('hidden');
    if (s1) s1.classList.remove('hidden');
    setElemStyle('wizard-progress-bar', 'width', '33%');
    setElemText('wizard-step-badge', 'Step 1 of 3: Specialty Domain');
    initLucide();
  };

  const calculateWizardRecommendation = () => {
    const resBox = document.getElementById('wizard-recommendation-content');
    if (!resBox) return;

    let testMatch = allGeneticTests[0]; // default
    if (wizardState.domain === 'prenatal') {
      testMatch = wizardState.context === 'symptoms' ? allGeneticTests.find(t => t.id === 'SMG-CMA-01') : allGeneticTests.find(t => t.id === 'SMG-NIPT-01');
    } else if (wizardState.domain === 'oncology') {
      testMatch = wizardState.context === 'symptoms' ? allGeneticTests.find(t => t.id === 'SMG-ONCO-02') : allGeneticTests.find(t => t.id === 'SMG-BRCA-01');
    } else if (wizardState.domain === 'rare-diseases') {
      testMatch = wizardState.context === 'familial' ? allGeneticTests.find(t => t.id === 'SMG-SANGER-01') : allGeneticTests.find(t => t.id === 'SMG-WES-01');
    } else if (wizardState.domain === 'cardio-neuro') {
      testMatch = allGeneticTests.find(t => t.id === 'SMG-CARDIO-01');
    } else if (wizardState.domain === 'pharmacogenomics') {
      testMatch = allGeneticTests.find(t => t.id === 'SMG-PGX-01');
    }

    if (!testMatch) testMatch = allGeneticTests[0];

    resBox.innerHTML = `
      <div class="bg-gradient-to-br from-brand-tint/80 to-white p-6 rounded-2xl border border-orange-200">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span class="px-3 py-1 bg-brand-orange text-white text-xs font-bold rounded-full uppercase tracking-wider flex items-center gap-1">
            <i data-lucide="check-circle" class="w-3.5 h-3.5"></i>
            <span>Optimal Diagnostic Match</span>
          </span>
          <span class="text-xs font-mono font-bold text-gray-500">${testMatch.id}</span>
        </div>

        <h3 class="text-xl sm:text-2xl font-black text-brand-black mb-2">${testMatch.title}</h3>
        <p class="text-xs sm:text-sm text-gray-700 leading-relaxed mb-6">${testMatch.description}</p>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
          <div class="bg-white p-3.5 rounded-xl border border-gray-200">
            <span class="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-1">Specimen Tube</span>
            <span class="text-xs font-bold text-brand-black flex items-center gap-1.5">
              <i data-lucide="flask-conical" class="w-3.5 h-3.5 text-brand-orange"></i>
              <span>${testMatch.sample}</span>
            </span>
          </div>
          <div class="bg-white p-3.5 rounded-xl border border-gray-200">
            <span class="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-1">Methodology</span>
            <span class="text-xs font-bold text-brand-black flex items-center gap-1.5">
              <i data-lucide="dna" class="w-3.5 h-3.5 text-brand-orange"></i>
              <span>${testMatch.method}</span>
            </span>
          </div>
          <div class="bg-white p-3.5 rounded-xl border border-gray-200">
            <span class="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-1">Turnaround Time</span>
            <span class="text-xs font-bold text-brand-orange flex items-center gap-1.5">
              <i data-lucide="clock" class="w-3.5 h-3.5"></i>
              <span>${testMatch.tat}</span>
            </span>
          </div>
        </div>

        <div class="flex flex-col sm:flex-row gap-3">
          <button onclick="window.bookSpecificTest('${testMatch.id}', '${testMatch.title.replace(/'/g, "\\'")}')" class="flex-1 py-3 px-5 bg-brand-orange hover:bg-orange-600 text-white text-xs font-bold rounded-xl shadow-lg transition flex items-center justify-center gap-2">
            <i data-lucide="calendar-check" class="w-4 h-4"></i>
            <span>Proceed & Book This Test</span>
          </button>
          <button onclick="window.openModal('modal-consult')" class="py-3 px-5 bg-white hover:bg-gray-100 text-brand-black text-xs font-bold rounded-xl border border-gray-300 transition flex items-center justify-center gap-2">
            <i data-lucide="user-check" class="w-4 h-4 text-brand-orange"></i>
            <span>Discuss with Genetic Counselor</span>
          </button>
        </div>
      </div>
    `;
    initLucide();
  };

  // 12. Interactive Specimen Journey Stepper
  const specimenSteps = [
    {
      title: '1. Cold-Chain Collection & Ingestion',
      subtitle: 'Streck BCT / EDTA Whole Blood / Tissue Barcoding',
      desc: 'Samples are received at Health City Vizag central accessioning with dual-barcode verification, temperature logging (4°C / Room Temp), and LIMS electronic requisition matching.',
      metrics: ['Dual-Barcode Verification', 'Temperature Integrity Check', 'Same-Day LIMS Registration'],
      icon: 'truck'
    },
    {
      title: '2. Automated Extraction & Qubit QC',
      subtitle: 'Magnetic Bead Nucleic Acid Isolation',
      desc: 'High-yield genomic DNA/RNA isolation utilizing magnetic bead chemistry. Quantification with Qubit 4 Fluorometer (A260/A280 1.8-2.0, RIN score > 7.0 for RNA).',
      metrics: ['Qubit Fluorometric QC', 'Nanodrop Spectrometry', 'Agilent TapeStation RIN > 7.0'],
      icon: 'flask-round'
    },
    {
      title: '3. High-Depth NGS Sequencing',
      subtitle: 'Illumina NextSeq & NovaSeq Flow Cells',
      desc: 'Targeted hybridization-capture library preparation followed by paired-end sequencing with guaranteed >100x mean depth for Exomes and >500x depth for Somatic Oncology.',
      metrics: ['Q30 Score > 85%', '>100x Mean Target Depth', '150bp Paired-End Reads'],
      icon: 'dna'
    },
    {
      title: '4. Bioinformatic Variant Calling',
      subtitle: 'BWA-MEM + GATK 4.0 Best Practices',
      desc: 'Raw FASTQ reads are aligned to GRCh38 human reference genome. In-house pipeline executes base quality recalibration, indel realignment, and variant calling (SNVs, InDels, CNVs).',
      metrics: ['GRCh38 Reference Genome', 'GATK 4.0 Best Practice', 'ClinVar & OMIM Annotation'],
      icon: 'binary'
    },
    {
      title: '5. ACMG / AMP 5-Tier Variant Curation',
      subtitle: 'PVS1, PS1, PM2, PP3, BS1 Classification',
      desc: 'Each identified genomic variation is manually curated against ACMG guidelines, population frequency databases (gnomAD < 0.01%), in-silico predictors (REVEL, CADD), and published literature.',
      metrics: ['5-Tier Classification', 'gnomAD Frequency Filter', 'In-Silico Pathogenicity Scores'],
      icon: 'shield-check'
    },
    {
      title: '6. MD Geneticist Sign-Off & Counseling',
      subtitle: 'Actionable Clinical Report & Post-Test Guidance',
      desc: 'Final reports are reviewed and signed by our Board-Certified Medical Geneticists. Complimentary pre- and post-test genetic counseling is scheduled for patients and referring physicians.',
      metrics: ['Board-Certified Sign-Off', 'Actionable Clinical Plan', 'Complimentary Post-Test Counseling'],
      icon: 'stethoscope'
    }
  ];

  window.selectSpecimenStep = (index) => {
    // Support both new card layout and buttons
    document.querySelectorAll('.specimen-step-card').forEach((card, i) => {
      const iconBox = card.querySelector('.step-icon-box');
      const stepPill = card.querySelector('.step-pill');
      const footerPill = card.querySelector('.step-footer-pill');

      if (i === index) {
        card.classList.add('active', 'border-brand-orange', 'ring-4', 'ring-brand-orange/20', 'shadow-xl', 'bg-white');
        card.classList.remove('border-gray-200', 'shadow-sm', 'ring-0');
        if (iconBox) {
          iconBox.className = 'step-icon-box w-12 h-12 rounded-2xl bg-brand-orange text-white flex items-center justify-center font-bold shadow-md shadow-orange-500/20 transition-all';
        }
        if (stepPill) {
          stepPill.className = 'step-pill px-3 py-1 bg-brand-tint text-brand-orange text-[11px] font-extrabold rounded-full uppercase tracking-wider border border-orange-200 transition-all';
        }
        if (footerPill) {
          footerPill.className = 'step-footer-pill flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-orange-50 text-brand-orange text-[11px] font-bold border border-orange-200 transition-all';
        }
      } else {
        card.classList.remove('active', 'border-brand-orange', 'ring-4', 'ring-brand-orange/20', 'shadow-xl');
        card.classList.add('border-gray-200', 'shadow-sm', 'bg-white');
        if (iconBox) {
          iconBox.className = 'step-icon-box w-12 h-12 rounded-2xl bg-gray-100 text-gray-700 flex items-center justify-center font-bold transition-all group-hover:bg-orange-50 group-hover:text-brand-orange';
        }
        if (stepPill) {
          stepPill.className = 'step-pill px-3 py-1 bg-gray-100 text-gray-600 text-[11px] font-bold rounded-full uppercase tracking-wider border border-gray-200/60 transition-all';
        }
        if (footerPill) {
          footerPill.className = 'step-footer-pill flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-gray-50 text-gray-600 text-[11px] font-semibold border border-gray-200/60 transition-all';
        }
      }
    });

    document.querySelectorAll('.specimen-step-btn').forEach((btn, i) => {
      if (i === index) {
        btn.classList.add('active', 'border-brand-orange', 'bg-brand-tint');
        btn.classList.remove('border-gray-200', 'bg-white');
      } else {
        btn.classList.remove('active', 'border-brand-orange', 'bg-brand-tint');
        btn.classList.add('border-gray-200', 'bg-white');
      }
    });

    const step = specimenSteps[index];
    const detailBox = document.getElementById('specimen-step-detail');
    if (detailBox && step) {
      detailBox.innerHTML = `
        <div class="bg-gradient-to-r from-gray-900 via-brand-black to-gray-900 text-white p-6 sm:p-8 rounded-3xl relative overflow-hidden shadow-2xl border border-gray-800">
          <div class="absolute -top-24 -right-24 w-80 h-80 bg-brand-orange/15 rounded-full blur-3xl pointer-events-none"></div>
          
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 pb-4 border-b border-gray-800 relative z-10">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-2xl bg-brand-orange flex items-center justify-center text-white shadow-lg shadow-orange-500/30 shrink-0">
                <i data-lucide="${step.icon}" class="w-6 h-6"></i>
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <span class="px-2.5 py-0.5 rounded-full bg-brand-orange/20 text-brand-orange text-[10px] font-extrabold uppercase tracking-wider border border-brand-orange/30">Stage ${index + 1} of 6 Protocol</span>
                  <span class="text-xs text-gray-400 font-mono hidden md:inline">LIMS Pipeline Step 0${index + 1}</span>
                </div>
                <h4 class="text-lg sm:text-xl font-black text-white mt-1">${step.title}</h4>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <span class="px-3 py-1 bg-white/10 rounded-xl text-xs font-mono text-gray-300 border border-white/10 flex items-center gap-1.5">
                <i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-brand-orange"></i>
                <span>NABL Quality Gate ${index + 1}</span>
              </span>
            </div>
          </div>

          <p class="text-xs font-mono text-brand-orange mb-2 relative z-10">${step.subtitle}</p>
          <p class="text-xs sm:text-sm text-gray-300 leading-relaxed mb-6 max-w-4xl relative z-10">${step.desc}</p>
          
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 relative z-10">
            ${step.metrics.map(m => `
              <div class="bg-gray-800/80 backdrop-blur-sm p-3.5 rounded-2xl border border-gray-700/80 flex items-center gap-2.5">
                <div class="w-6 h-6 rounded-lg bg-brand-orange/20 text-brand-orange flex items-center justify-center shrink-0">
                  <i data-lucide="check" class="w-3.5 h-3.5"></i>
                </div>
                <span class="text-xs font-bold text-gray-200">${m}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;
      initLucide();
    }
  };

  // 13. Interactive 3-Generation Pedigree Risk Simulator
  const pedigreeData = {
    dominant: {
      title: 'Autosomal Dominant Inheritance',
      prob: '50% Transmission Risk per Child',
      desc: 'Affected individuals have one mutated gene copy from an affected parent. Both males and females are equally likely to inherit and transmit the condition (e.g. BRCA1/2 HBOC, Marfan Syndrome, Huntington).',
      highlightProband: 'Affected (50% Risk)'
    },
    recessive: {
      title: 'Autosomal Recessive Inheritance',
      prob: '25% Affected, 50% Asymptomatic Carrier Risk',
      desc: 'Both parents are asymptomatic carriers. With each pregnancy, there is a 25% chance of an affected child, 50% chance of a carrier, and 25% chance of an unaffected child (e.g. Thalassemia, Spinal Muscular Atrophy, Cystic Fibrosis).',
      highlightProband: 'Carrier / Affected'
    },
    xlinked: {
      title: 'X-Linked Recessive Inheritance',
      prob: '50% of Carrier Mother’s Sons Affected',
      desc: 'Carrier mothers have a 50% chance of transmitting the condition to sons (hemizygous affected) and 50% chance of transmitting carrier status to daughters (e.g. Duchenne Muscular Dystrophy, Hemophilia).',
      highlightProband: 'Male Hemizygous Affected'
    }
  };

  window.selectPedigreePattern = (pattern) => {
    document.querySelectorAll('.pedigree-tab-btn').forEach(btn => {
      if (btn.getAttribute('data-pattern') === pattern) {
        btn.classList.add('bg-brand-orange', 'text-white');
        btn.classList.remove('bg-white', 'text-gray-700');
      } else {
        btn.classList.remove('bg-brand-orange', 'text-white');
        btn.classList.add('bg-white', 'text-gray-700');
      }
    });

    const info = pedigreeData[pattern] || pedigreeData.dominant;
    const infoBox = document.getElementById('pedigree-pattern-info');
    if (infoBox) {
      infoBox.innerHTML = `
        <div class="bg-brand-tint/70 p-5 rounded-2xl border border-orange-200">
          <div class="flex items-center justify-between gap-2 mb-2">
            <h4 class="text-sm sm:text-base font-bold text-brand-black flex items-center gap-2">
              <i data-lucide="git-branch" class="w-4 h-4 text-brand-orange"></i>
              <span>${info.title}</span>
            </h4>
            <span class="px-2.5 py-0.5 bg-brand-orange text-white text-[11px] font-bold rounded-full">${info.prob}</span>
          </div>
          <p class="text-xs text-gray-700 leading-relaxed mb-3">${info.desc}</p>
          <div class="flex items-center gap-2 text-xs font-bold text-brand-orange">
            <i data-lucide="help-circle" class="w-4 h-4"></i>
            <span>Proband Clinical Status: ${info.highlightProband}</span>
          </div>
        </div>
      `;
      initLucide();
    }
  };

  // 14. Interactive B2B Molecular Reagents Volume & Discount Calculator
  const extractionSlider = document.getElementById('reagent-slider-extractions');
  const pcrSlider = document.getElementById('reagent-slider-pcr');
  const bctSlider = document.getElementById('reagent-slider-bct');

  const updateReagentPricing = () => {
    if (!extractionSlider) return;

    const extractions = parseInt(extractionSlider.value, 10);
    const pcrRxns = pcrSlider ? parseInt(pcrSlider.value, 10) : 500;
    const bctPacks = bctSlider ? parseInt(bctSlider.value, 10) : 2;

    const extDisplay = document.getElementById('reagent-display-extractions');
    const pcrDisplay = document.getElementById('reagent-display-pcr');
    const bctDisplay = document.getElementById('reagent-display-bct');

    if (extDisplay) extDisplay.textContent = `${extractions.toLocaleString()} Tests / Month`;
    if (pcrDisplay) pcrDisplay.textContent = `${pcrRxns.toLocaleString()} Rxns / Month`;
    if (bctDisplay) bctDisplay.textContent = `${bctPacks * 100} Tubes (${bctPacks} Packs)`;

    // Base cost estimates
    const baseExtractionCost = extractions * 180;
    const basePcrCost = pcrRxns * 95;
    const baseBctCost = bctPacks * 9500;
    const totalGross = baseExtractionCost + basePcrCost + baseBctCost;

    let discountPercent = 10;
    if (totalGross > 150000) discountPercent = 25;
    else if (totalGross > 75000) discountPercent = 18;

    const discountedTotal = Math.round(totalGross * (1 - discountPercent / 100));
    const savings = totalGross - discountedTotal;

    setElemText('reagent-estimated-total', `INR ${discountedTotal.toLocaleString('en-IN')}`);
    setElemText('reagent-estimated-savings', `Save INR ${savings.toLocaleString('en-IN')} / mo`);
    setElemText('reagent-discount-tier', `${discountPercent}% Institutional Tier`);
  };

  if (extractionSlider) {
    extractionSlider.addEventListener('input', updateReagentPricing);
    if (pcrSlider) pcrSlider.addEventListener('input', updateReagentPricing);
    if (bctSlider) bctSlider.addEventListener('input', updateReagentPricing);
    updateReagentPricing();
  }

  // 15. ACMG Sample Diagnostic Report Viewer
  const reportVariants = {
    brca1: {
      gene: 'BRCA1',
      transcript: 'NM_007294.4:c.68_69delAG (p.Glu23Valfs*17)',
      coordinate: 'chr17:43124030-43124031',
      zygosity: 'Heterozygous',
      classification: 'Pathogenic (Class 1)',
      evidence: 'PVS1 (Frameshift in critical domain), PS1 (Well-established pathogenic), PM2 (Extremely low allele frequency in gnomAD).',
      recommendation: 'High lifetime risk of Breast and Ovarian Cancer. Recommended enhanced MRI surveillance, bilateral risk-reducing surgery discussion, and cascade familial testing.'
    },
    cftr: {
      gene: 'CFTR',
      transcript: 'NM_000492.3:c.1521_1523delCTT (p.Phe508del)',
      coordinate: 'chr7:117559590-117559593',
      zygosity: 'Heterozygous (Carrier)',
      classification: 'Pathogenic (Carrier Status)',
      evidence: 'PVS1, PS1, PS3, PM2. Classic DeltaF508 loss-of-function mutation associated with Cystic Fibrosis.',
      recommendation: 'Asymptomatic carrier. Partner carrier testing for CFTR is strongly advised for reproductive risk quantification (25% recurrence risk if partner is carrier).'
    },
    trisomy21: {
      gene: 'Chromosome 21',
      transcript: 'Complete Aneuploidy (Down Syndrome)',
      coordinate: 'cfDNA Fetal Fraction: 9.4%',
      zygosity: 'Fetal Aneuploidy Detected',
      classification: 'High Risk for Trisomy 21',
      evidence: 'cfDNA z-score: +8.92 (Threshold > 3.0). High positive predictive value for Trisomy 21.',
      recommendation: 'Diagnostic confirmation via Amniocentesis (Karyotyping / QF-PCR / CMA) recommended alongside comprehensive pre-test and post-test genetic counseling.'
    }
  };

  window.selectSampleReportVariant = (variantKey) => {
    document.querySelectorAll('.report-variant-tab').forEach(btn => {
      if (btn.getAttribute('data-variant') === variantKey) {
        btn.classList.add('bg-brand-orange', 'text-white');
        btn.classList.remove('bg-gray-100', 'text-gray-700');
      } else {
        btn.classList.remove('bg-brand-orange', 'text-white');
        btn.classList.add('bg-gray-100', 'text-gray-700');
      }
    });

    const v = reportVariants[variantKey] || reportVariants.brca1;
    const bodyEl = document.getElementById('sample-report-body');
    if (bodyEl) {
      bodyEl.innerHTML = `
        <div class="space-y-4">
          <div class="bg-gray-50 p-4 rounded-xl border border-gray-200">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <span class="text-gray-500 font-bold block">Gene / Locus:</span>
                <span class="text-brand-black font-black text-sm">${v.gene}</span>
              </div>
              <div>
                <span class="text-gray-500 font-bold block">ACMG Classification:</span>
                <span class="px-2.5 py-0.5 bg-red-100 text-red-700 font-bold rounded-full inline-block mt-0.5">${v.classification}</span>
              </div>
              <div>
                <span class="text-gray-500 font-bold block">Variant Nomenclature:</span>
                <span class="font-mono text-gray-800">${v.transcript}</span>
              </div>
              <div>
                <span class="text-gray-500 font-bold block">Zygosity:</span>
                <span class="font-semibold text-gray-800">${v.zygosity}</span>
              </div>
            </div>
          </div>

          <div class="bg-white p-4 rounded-xl border border-gray-200">
            <span class="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">ACMG / AMP Classification Evidence Criteria</span>
            <p class="text-xs text-gray-800 leading-relaxed font-mono bg-gray-50 p-2.5 rounded-lg border border-gray-100">${v.evidence}</p>
          </div>

          <div class="bg-brand-tint/60 p-4 rounded-xl border border-orange-200">
            <span class="text-xs font-bold text-brand-orange uppercase tracking-wider block mb-1">Clinical Actionability & Genetic Recommendation</span>
            <p class="text-xs text-gray-800 leading-relaxed">${v.recommendation}</p>
          </div>
        </div>
      `;
      initLucide();
    }
  };

  // 16. Interactive Searchable Accordion FAQs
  const faqItems = document.querySelectorAll('.faq-accordion-item');
  const faqSearchInput = document.getElementById('faqSearchInput');
  const faqCategoryTabs = document.querySelectorAll('.faq-category-tab');

  faqItems.forEach(item => {
    const header = item.querySelector('.faq-header');
    if (header) {
      header.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        faqItems.forEach(i => i.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
        initLucide();
      });
    }
  });

  if (faqSearchInput) {
    faqSearchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      faqItems.forEach(item => {
        const text = item.textContent.toLowerCase();
        if (text.includes(q)) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  }

  if (faqCategoryTabs) {
    faqCategoryTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        faqCategoryTabs.forEach(t => {
          t.classList.remove('bg-brand-orange', 'text-white');
          t.classList.add('bg-white', 'text-gray-700');
        });
        tab.classList.add('bg-brand-orange', 'text-white');
        tab.classList.remove('bg-white', 'text-gray-700');

        const cat = tab.getAttribute('data-category');
        faqItems.forEach(item => {
          const itemCat = item.getAttribute('data-category');
          if (cat === 'all' || itemCat === cat) {
            item.classList.remove('hidden');
          } else {
            item.classList.add('hidden');
          }
        });
      });
    });
  }

  // 17. Toast Notification System
  window.showToast = (message, isSuccess = true) => {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.borderLeftColor = isSuccess ? '#FF6F00' : '#DC2626';
    toast.innerHTML = `
      <i data-lucide="${isSuccess ? 'check-circle-2' : 'alert-circle'}" class="w-5 h-5 shrink-0 ${isSuccess ? 'text-brand-orange' : 'text-red-500'}"></i>
      <span class="text-xs sm:text-sm font-medium leading-snug">${message}</span>
    `;
    container.appendChild(toast);
    initLucide();

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 4500);
  };

  // 18. Form Submissions
  const bookingForm = document.getElementById('bookingForm');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const patientName = document.getElementById('patientName') ? document.getElementById('patientName').value : 'Patient';
      const refId = 'SMG-' + Math.floor(100000 + Math.random() * 900000);
      window.closeModal('modal-book-test');
      bookingForm.reset();
      window.showToast(`Thank you, ${patientName}! Your diagnostic request has been logged (Ref ID: ${refId}). Our laboratory will contact you immediately.`);
    });
  }

  const consultForm = document.getElementById('consultForm');
  if (consultForm) {
    consultForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('consultName') ? document.getElementById('consultName').value : 'Patient';
      window.closeModal('modal-consult');
      consultForm.reset();
      window.showToast(`Genetic counseling appointment requested for ${name}. Our clinical geneticist will reach out to schedule your session.`);
    });
  }

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      window.closeModal('modal-contact');
      contactForm.reset();
      window.showToast(`Thank you for contacting Shubhakruth Medical Genetics! We have received your inquiry and will respond within 24 hours.`);
    });
  }

  const reagentQuoteForm = document.getElementById('reagentQuoteForm');
  if (reagentQuoteForm) {
    reagentQuoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const instName = document.getElementById('instName') ? document.getElementById('instName').value : 'Institution';
      const rfqId = 'RFQ-SMG-' + Math.floor(10000 + Math.random() * 90000);
      reagentQuoteForm.reset();
      window.showToast(`Quote Request (${rfqId}) for ${instName} received! Our B2B Reagents division will send institutional pricing shortly.`);
    });
  }

  const clinicianTrfForm = document.getElementById('clinicianTrfForm');
  if (clinicianTrfForm) {
    clinicianTrfForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const docName = document.getElementById('drName') ? document.getElementById('drName').value : 'Doctor';
      clinicianTrfForm.reset();
      window.showToast(`Thank you, Dr. ${docName}! Test Requisition & Sample Pickup kit has been dispatched.`);
    });
  }

  // 19. Sample & TRF Live Barcode Tracking System
  const sampleTrackingDatabase = {
    'SMG-NIPT-9021': {
      id: 'SMG-NIPT-9021',
      patientCode: 'PT-88214 (K. Sravani)',
      testName: 'Non-Invasive Prenatal Testing (NIPT Comprehensive)',
      doctor: 'Dr. V. Radha, MD (OBGYN), Visakhapatnam',
      receivedDate: '18-Sep-2026 09:30 AM',
      sampleType: '10 ml Maternal Blood (Streck BCT Tube)',
      tempLog: '4.2°C Cold-Chain Verified OK',
      currentStage: 4,
      progressPercent: 75,
      statusLabel: 'Stage 4: Bioinformatic cfDNA Aneuploidy Calling',
      estimatedRelease: '22-Sep-2026 (In 2 Days)',
      qcSummary: 'cfDNA Fetal Fraction: 9.4% (Qubit Fluorometer QC Passed, Z-Score Computed)',
      history: [
        { time: '18-Sep 09:30 AM', event: 'Specimen Received at Central Accessioning Vizag (Dual-Barcoded)' },
        { time: '18-Sep 02:15 PM', event: 'Plasma Separation & cfDNA Extraction (Qubit QC: 18.4 ng/ul)' },
        { time: '19-Sep 11:00 AM', event: 'Illumina NovaSeq Library Prep & Cluster Generation (Q30 > 91%)' },
        { time: '20-Sep 04:30 PM', event: 'Bioinformatic Alignment to GRCh38 & In-House Z-Score Modeling' }
      ]
    },
    'SMG-WES-4412': {
      id: 'SMG-WES-4412',
      patientCode: 'PT-76490 (Master A. Teja - Trio)',
      testName: 'Whole Exome Sequencing (Trio Analysis)',
      doctor: 'Dr. P. Srinivas, DM (Pediatric Neurology), Health City',
      receivedDate: '15-Sep-2026 11:00 AM',
      sampleType: '3x 4 ml EDTA Whole Blood (Proband + Parents)',
      tempLog: 'Room Temp / 22°C Monitored',
      currentStage: 3,
      progressPercent: 55,
      statusLabel: 'Stage 3: Illumina High-Depth Sequencing (>100x Target)',
      estimatedRelease: '26-Sep-2026 (In 6 Days)',
      qcSummary: 'Agilent TapeStation Genomic DNA RIN: 8.4 / 8.6 / 8.2 (Excellent Quality)',
      history: [
        { time: '15-Sep 11:00 AM', event: 'Trio Blood Specimen Accessioned & Barcoded' },
        { time: '16-Sep 03:00 PM', event: 'Automated Magnetic Bead Extraction & TapeStation RIN Check' },
        { time: '18-Sep 09:00 AM', event: 'Agilent SureSelect Human All Exon v8 Capture & Hybridization' },
        { time: '20-Sep 01:00 PM', event: 'Paired-End Sequencing Run in Progress (NovaSeq 6000)' }
      ]
    },
    'SMG-ONCO-3180': {
      id: 'SMG-ONCO-3180',
      patientCode: 'PT-99412 (M. Satyanarayana)',
      testName: 'Solid Tumor Comprehensive Somatic Panel (52 Genes)',
      doctor: 'Dr. K. Anand, MD (Medical Oncology), Visakhapatnam',
      receivedDate: '12-Sep-2026 02:00 PM',
      sampleType: 'FFPE Tissue Block (35% Tumor Nuclei Verified)',
      tempLog: 'Ambient Sealed Transport',
      currentStage: 5,
      progressPercent: 90,
      statusLabel: 'Stage 5: MD Geneticist & ACMG/AMP Somatic Curation',
      estimatedRelease: '21-Sep-2026 (Tomorrow)',
      qcSummary: 'DNA/RNA Yield: 120 ng (DV200 > 65%). Actionable driver mutations under curation.',
      history: [
        { time: '12-Sep 02:00 PM', event: 'FFPE Block Received & Pathologist Tumor Nuclei Assessment' },
        { time: '13-Sep 10:30 AM', event: 'Deparaffinization & Dual DNA/RNA Extraction' },
        { time: '15-Sep 05:00 PM', event: 'Deep Targeted NGS Sequencing (>500x Coverage Depth)' },
        { time: '18-Sep 03:00 PM', event: 'Variant Annotation against OncoKB & CIViC Databases' },
        { time: '20-Sep 06:00 PM', event: 'Clinical Sign-off by Board-Certified Medical Geneticist' }
      ]
    },
    'SMG-CMA-5520': {
      id: 'SMG-CMA-5520',
      patientCode: 'PT-65123 (Baby of Sunitha)',
      testName: 'Chromosomal Microarray (CytoScan HD 750K)',
      doctor: 'Dr. N. Lavanya, MS (Fetal Medicine), Vizag',
      receivedDate: '08-Sep-2026 10:00 AM',
      sampleType: '15 ml Amniotic Fluid (Non-bloody)',
      tempLog: '4°C Controlled',
      currentStage: 6,
      progressPercent: 100,
      statusLabel: 'Stage 6: Report Released & Verified by Medical Geneticist',
      estimatedRelease: 'Completed & Delivered',
      qcSummary: 'High-density Oligo-SNP Array Complete. Final ACMG Clinical Report generated.',
      history: [
        { time: '08-Sep 10:00 AM', event: 'Amniotic Fluid Sample Accessioned' },
        { time: '09-Sep 11:00 AM', event: 'QF-PCR Maternal Cell Contamination (MCC) Excluded' },
        { time: '11-Sep 04:00 PM', event: 'Microarray Hybridization & ChAS Software CNV Segmentation' },
        { time: '14-Sep 02:00 PM', event: 'Final Clinical Sign-off & Counselor Notification' }
      ]
    }
  };

  window.trackSampleBarcode = (barcodeInput) => {
    const code = (barcodeInput || (document.getElementById('tracker-barcode-input') ? document.getElementById('tracker-barcode-input').value : '')).trim().toUpperCase();
    
    if (!code) {
      window.showToast('Please enter a valid Sample Barcode or TRF Number', false);
      return;
    }

    let sampleData = sampleTrackingDatabase[code];
    
    // Fallback generator for arbitrary entered barcodes
    if (!sampleData) {
      sampleData = {
        id: code,
        patientCode: 'PT-' + Math.floor(10000 + Math.random() * 90000) + ' (Verified Patient)',
        testName: 'Clinical Diagnostic Assay (Automated Lookup)',
        doctor: 'Referring Consultant Physician',
        receivedDate: 'Today 09:00 AM',
        sampleType: 'Whole Blood / Specimen Received',
        tempLog: '4.0°C Cold-Chain Logged',
        currentStage: 2,
        progressPercent: 35,
        statusLabel: 'Stage 2: Nucleic Acid Extraction & Fluorometric QC',
        estimatedRelease: 'Within Standard TAT',
        qcSummary: 'Accessioned and undergoing standard pre-analytical quality control.',
        history: [
          { time: 'Today 09:00 AM', event: 'Barcode Scanned & Ingested into SMGPL Central LIMS' },
          { time: 'Today 11:30 AM', event: 'Automated Magnetic Bead Extraction & Purity Check' }
        ]
      };
    }

    window.renderTrackerResults(sampleData);
    window.openModal('modal-sample-tracker');
  };

  window.renderTrackerResults = (sample) => {
    const container = document.getElementById('tracker-results-container');
    if (!container) return;

    const stages = [
      { num: 1, name: 'Sample Received', icon: 'truck' },
      { num: 2, name: 'Extraction & QC', icon: 'flask-round' },
      { num: 3, name: 'NGS Sequencing', icon: 'dna' },
      { num: 4, name: 'Variant Calling', icon: 'binary' },
      { num: 5, name: 'ACMG Curation', icon: 'shield-check' },
      { num: 6, name: 'MD Sign-Off', icon: 'stethoscope' }
    ];

    container.innerHTML = `
      <div class="space-y-6">
        <!-- Header Info Card -->
        <div class="bg-gradient-to-r from-brand-black to-gray-900 text-white p-6 rounded-2xl border border-gray-800 shadow-md">
          <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div class="flex items-center gap-2">
              <span class="px-3 py-1 bg-brand-orange text-white text-xs font-mono font-bold rounded-lg tracking-wider">${sample.id}</span>
              <span class="px-2.5 py-0.5 bg-green-500/20 text-green-400 border border-green-500/30 text-xs font-semibold rounded-full flex items-center gap-1">
                <span class="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                <span>Active LIMS Workflow</span>
              </span>
            </div>
            <span class="text-xs text-gray-400">Est. Release: <strong class="text-brand-orange">${sample.estimatedRelease}</strong></span>
          </div>

          <h3 class="text-lg sm:text-xl font-bold text-white mb-1">${sample.testName}</h3>
          <p class="text-xs text-gray-400 mb-4">Patient: <strong class="text-gray-200">${sample.patientCode}</strong> • Clinician: <strong class="text-gray-200">${sample.doctor}</strong></p>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <div class="bg-gray-800/80 p-2.5 rounded-xl border border-gray-700">
              <span class="text-gray-400 block text-[11px]">Accession Date:</span>
              <span class="font-semibold text-gray-200">${sample.receivedDate}</span>
            </div>
            <div class="bg-gray-800/80 p-2.5 rounded-xl border border-gray-700">
              <span class="text-gray-400 block text-[11px]">Specimen Condition:</span>
              <span class="font-semibold text-brand-orange">${sample.tempLog}</span>
            </div>
            <div class="bg-gray-800/80 p-2.5 rounded-xl border border-gray-700">
              <span class="text-gray-400 block text-[11px]">Tube / Type:</span>
              <span class="font-semibold text-gray-200 truncate block">${sample.sampleType}</span>
            </div>
          </div>
        </div>

        <!-- Progress Percentage Bar -->
        <div class="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
          <div class="flex items-center justify-between text-xs font-bold mb-2">
            <span class="text-brand-black flex items-center gap-1.5">
              <i data-lucide="activity" class="w-4 h-4 text-brand-orange"></i>
              <span>${sample.statusLabel}</span>
            </span>
            <span class="text-brand-orange">${sample.progressPercent}% Complete</span>
          </div>
          <div class="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
            <div class="bg-gradient-to-r from-orange-400 to-brand-orange h-3 rounded-full transition-all duration-700" style="width: ${sample.progressPercent}%"></div>
          </div>
        </div>

        <!-- 6-Stage Timeline Nodes -->
        <div class="bg-gray-50 p-6 rounded-2xl border border-gray-200">
          <h4 class="text-xs font-bold uppercase tracking-wider text-gray-500 mb-6">Diagnostic Workflow Milestones</h4>
          <div class="grid grid-cols-2 md:grid-cols-6 gap-3">
            ${stages.map(st => {
              let stateClass = 'pending';
              let iconBg = 'bg-white text-gray-400 border-gray-200';
              if (st.num < sample.currentStage) {
                stateClass = 'completed';
                iconBg = 'bg-brand-orange text-white border-brand-orange';
              } else if (st.num === sample.currentStage) {
                stateClass = 'active';
                iconBg = 'bg-brand-black text-brand-orange border-brand-orange ring-4 ring-orange-200';
              }
              return `
                <div class="flex flex-col items-center text-center p-3 rounded-xl ${stateClass === 'active' ? 'bg-white shadow-sm border border-orange-200' : ''}">
                  <div class="w-10 h-10 rounded-xl border flex items-center justify-center mb-2 transition-all ${iconBg}">
                    <i data-lucide="${st.icon}" class="w-4 h-4"></i>
                  </div>
                  <span class="text-[11px] font-bold text-brand-black leading-tight">${st.name}</span>
                  <span class="text-[10px] text-gray-500 mt-0.5">${stateClass === 'completed' ? 'Done' : (stateClass === 'active' ? 'In Progress' : 'Queued')}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Real-Time Activity Log -->
        <div class="bg-white p-5 rounded-2xl border border-gray-200">
          <h4 class="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3 flex items-center gap-1.5">
            <i data-lucide="history" class="w-3.5 h-3.5 text-brand-orange"></i>
            <span>Verified Laboratory Audit Trail</span>
          </h4>
          <div class="space-y-2.5">
            ${sample.history.map(h => `
              <div class="flex items-start gap-3 text-xs p-2.5 rounded-lg bg-gray-50 border border-gray-100">
                <span class="font-mono font-bold text-gray-400 shrink-0 w-28 text-[11px]">${h.time}</span>
                <span class="text-gray-800 font-medium">${h.event}</span>
              </div>
            `).join('')}
          </div>
          <p class="text-[11px] text-gray-500 mt-3 italic">${sample.qcSummary}</p>
        </div>

        <!-- Action Buttons -->
        <div class="flex flex-wrap items-center gap-3 pt-2">
          <button onclick="window.showToast('Provisional sample audit trail downloaded.')" class="flex-1 py-3 px-4 bg-gray-900 hover:bg-black text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-2">
            <i data-lucide="download" class="w-4 h-4 text-brand-orange"></i>
            <span>Download Audit Summary</span>
          </button>
          <button onclick="window.openModal('modal-consult')" class="flex-1 py-3 px-4 bg-brand-orange hover:bg-orange-600 text-white text-xs font-bold rounded-xl shadow transition flex items-center justify-center gap-2">
            <i data-lucide="phone-call" class="w-4 h-4"></i>
            <span>Speak with Lab Geneticist</span>
          </button>
        </div>
      </div>
    `;
    initLucide();
  };

  // 20. ACMG Variant Evidence Classifier Sandbox
  const acmgCriteriaWeights = {
    PVS1: { type: 'pathogenic', strength: 'Very Strong', desc: 'Null variant (nonsense, frameshift, canonical splice sites) in a gene where LOF is a known mechanism of disease.' },
    PS1: { type: 'pathogenic', strength: 'Strong', desc: 'Same amino acid change as a previously established pathogenic variant.' },
    PS2: { type: 'pathogenic', strength: 'Strong', desc: 'De novo mutation (confirmed parental paternity/maternity).' },
    PS3: { type: 'pathogenic', strength: 'Strong', desc: 'Well-established in vitro or in vivo functional studies supportive of a damaging effect.' },
    PS4: { type: 'pathogenic', strength: 'Strong', desc: 'Prevalence in affected individuals is significantly increased compared with control population.' },
    PM1: { type: 'pathogenic', strength: 'Moderate', desc: 'Located in a mutational hot spot and/or critical and well-established functional domain.' },
    PM2: { type: 'pathogenic', strength: 'Moderate', desc: 'Absent from controls (or extremely low frequency) in gnomAD (allele freq < 0.0001).' },
    PM4: { type: 'pathogenic', strength: 'Moderate', desc: 'Protein length changes as a result of in-frame deletions/insertions in a non-repeat region.' },
    PP3: { type: 'pathogenic', strength: 'Supporting', desc: 'Multiple lines of computational evidence support a deleterious effect on the gene or gene product.' },
    PP4: { type: 'pathogenic', strength: 'Supporting', desc: 'Patient phenotype or family history is highly specific for a disease with a single genetic etiology.' },
    BA1: { type: 'benign', strength: 'Stand-alone', desc: 'Allele frequency is > 5% in gnomAD / 1000 Genomes project.' },
    BS1: { type: 'benign', strength: 'Strong', desc: 'Allele frequency is greater than expected for disorder.' },
    BS2: { type: 'benign', strength: 'Strong', desc: 'Observed in a healthy adult individual for a recessive (homozygous), dominant, or X-linked disorder.' },
    BP4: { type: 'benign', strength: 'Supporting', desc: 'Multiple lines of computational evidence suggest no impact on gene product.' }
  };

  const activeAcmgCriteria = new Set(['PVS1', 'PS1', 'PM2', 'PP3']);

  window.toggleAcmgCriterion = (code) => {
    if (activeAcmgCriteria.has(code)) {
      activeAcmgCriteria.delete(code);
    } else {
      activeAcmgCriteria.add(code);
    }
    window.calculateAcmgScore();
  };

  window.loadAcmgPreset = (presetKey) => {
    activeAcmgCriteria.clear();
    if (presetKey === 'brca1') {
      ['PVS1', 'PS1', 'PM2', 'PP3'].forEach(c => activeAcmgCriteria.add(c));
    } else if (presetKey === 'cftr') {
      ['PVS1', 'PS3', 'PM2', 'PP3'].forEach(c => activeAcmgCriteria.add(c));
    } else if (presetKey === 'tp53') {
      ['PS1', 'PS3', 'PM1', 'PP3'].forEach(c => activeAcmgCriteria.add(c));
    } else if (presetKey === 'vus') {
      ['PM2', 'PP3'].forEach(c => activeAcmgCriteria.add(c));
    } else if (presetKey === 'benign') {
      ['BA1', 'BS1'].forEach(c => activeAcmgCriteria.add(c));
    }
    window.calculateAcmgScore();
  };

  window.calculateAcmgScore = () => {
    let pvs = 0, ps = 0, pm = 0, pp = 0, ba = 0, bs = 0, bp = 0;

    activeAcmgCriteria.forEach(code => {
      if (code === 'PVS1') pvs++;
      else if (code.startsWith('PS')) ps++;
      else if (code.startsWith('PM')) pm++;
      else if (code.startsWith('PP')) pp++;
      else if (code.startsWith('BA')) ba++;
      else if (code.startsWith('BS')) bs++;
      else if (code.startsWith('BP')) bp++;
    });

    let classification = 'Class 3: Variant of Uncertain Significance (VUS)';
    let badgeColor = 'bg-amber-100 text-amber-800 border-amber-300';
    let actionability = 'Clinical significance remains inconclusive. Routine clinical management should NOT be altered based solely on this variant. Familial co-segregation analysis recommended.';

    if (ba >= 1 || bs >= 2 || (bs >= 1 && bp >= 2)) {
      classification = 'Class 1: Benign Polymorphism';
      badgeColor = 'bg-emerald-100 text-emerald-800 border-emerald-300';
      actionability = 'Variant is considered non-disease causing and commonly found in healthy populations. No altered clinical surveillance indicated.';
    } else if (bs >= 1 || bp >= 2) {
      classification = 'Class 2: Likely Benign';
      badgeColor = 'bg-teal-100 text-teal-800 border-teal-300';
      actionability = 'High probability (>90%) of being non-pathogenic. General population surveillance guidelines apply.';
    } else if (
      (pvs >= 1 && (ps >= 1 || pm >= 2 || (pm >= 1 && pp >= 1) || pp >= 2)) ||
      (ps >= 2) ||
      (ps >= 1 && (pm >= 3 || (pm >= 2 && pp >= 2) || (pm >= 1 && pp >= 4)))
    ) {
      classification = 'Class 5: Pathogenic (Clinically Actionable)';
      badgeColor = 'bg-red-100 text-red-800 border-red-300';
      actionability = 'Confirmed high-penetrance disease-causing variant. Initiate targeted clinical management, surveillance protocol, cascade testing for first-degree relatives, and pre-test genetic counseling.';
    } else if (
      (pvs >= 1 && pm >= 1) ||
      (ps >= 1 && pm >= 1) ||
      (ps >= 1 && pp >= 2) ||
      (pm >= 3) ||
      (pm >= 2 && pp >= 2)
    ) {
      classification = 'Class 4: Likely Pathogenic';
      badgeColor = 'bg-orange-100 text-orange-800 border-orange-300';
      actionability = 'Greater than 90% certainty of disease causality. Clinical actionability should be correlated with phenotypic presentation and family pedigree.';
    }

    setElemText('acmg-result-badge', classification);
    const badgeEl = document.getElementById('acmg-result-badge');
    if (badgeEl) {
      badgeEl.className = `px-3.5 py-1.5 rounded-full text-xs font-bold border inline-block ${badgeColor}`;
    }
    setElemText('acmg-actionability-text', actionability);
    setElemText('acmg-active-count', `${activeAcmgCriteria.size} Evidence Codes Selected`);

    // Update chip styling
    document.querySelectorAll('.acmg-chip').forEach(chip => {
      const code = chip.getAttribute('data-code');
      const info = acmgCriteriaWeights[code];
      if (activeAcmgCriteria.has(code)) {
        if (info && info.type === 'benign') {
          chip.classList.add('selected-benign');
          chip.classList.remove('selected-pathogenic');
        } else {
          chip.classList.add('selected-pathogenic');
          chip.classList.remove('selected-benign');
        }
      } else {
        chip.classList.remove('selected-pathogenic', 'selected-benign');
      }
    });
  };

  // 21. Interactive Hereditary Risk Assessment Screener
  const riskQuizState = {
    step: 1,
    domain: 'oncology',
    relatives: 'none',
    consanguinity: 'no',
    priorTest: 'no'
  };

  window.selectRiskDomain = (val) => {
    riskQuizState.domain = val;
    document.querySelectorAll('.risk-domain-btn').forEach(b => {
      if (b.getAttribute('data-val') === val) {
        b.classList.add('selected');
      } else {
        b.classList.remove('selected');
      }
    });
  };

  window.selectRiskRelatives = (val) => {
    riskQuizState.relatives = val;
    document.querySelectorAll('.risk-relatives-btn').forEach(b => {
      if (b.getAttribute('data-val') === val) {
        b.classList.add('selected');
      } else {
        b.classList.remove('selected');
      }
    });
  };

  window.selectRiskConsanguinity = (val) => {
    riskQuizState.consanguinity = val;
    document.querySelectorAll('.risk-consanguinity-btn').forEach(b => {
      if (b.getAttribute('data-val') === val) {
        b.classList.add('selected');
      } else {
        b.classList.remove('selected');
      }
    });
  };

  window.selectRiskPriorTest = (val) => {
    riskQuizState.priorTest = val;
    document.querySelectorAll('.risk-prior-btn').forEach(b => {
      if (b.getAttribute('data-val') === val) {
        b.classList.add('selected');
      } else {
        b.classList.remove('selected');
      }
    });
  };

  window.nextRiskQuizStep = (nextStepNum) => {
    riskQuizState.step = nextStepNum;
    for (let i = 1; i <= 4; i++) {
      const stepEl = document.getElementById(`risk-step-${i}`);
      if (stepEl) {
        if (i === nextStepNum) stepEl.classList.remove('hidden');
        else stepEl.classList.add('hidden');
      }
    }

    const progressEl = document.getElementById('risk-screener-progress');
    if (progressEl) {
      progressEl.style.width = `${(nextStepNum / 4) * 100}%`;
    }

    if (nextStepNum === 4) {
      window.calculateRiskResult();
    }
    initLucide();
  };

  window.calculateRiskResult = () => {
    let score = 0;
    if (riskQuizState.relatives === 'multiple_young') score += 4;
    else if (riskQuizState.relatives === 'two_plus') score += 3;
    else if (riskQuizState.relatives === 'one') score += 1;

    if (riskQuizState.consanguinity === 'yes') score += 2;
    if (riskQuizState.priorTest === 'inconclusive') score += 2;

    const resultBox = document.getElementById('risk-result-box');
    if (!resultBox) return;

    let tier = 'Standard Population Baseline Risk';
    let tierColor = 'text-green-700 bg-green-50 border-green-200';
    let meterWidth = '25%';
    let recTest = 'General Wellness / Carrier Screening';
    let advice = 'Your responses indicate a baseline general risk profile. Routine age-appropriate screening guidelines are recommended.';

    if (score >= 4) {
      tier = 'Elevated Hereditary Risk Profile (High Clinical Priority)';
      tierColor = 'text-red-700 bg-red-50 border-red-200';
      meterWidth = '90%';
      recTest = riskQuizState.domain === 'oncology' ? 'Hereditary Breast & Ovarian Cancer (HBOC) 16-Gene Panel' : (riskQuizState.domain === 'cardiac' ? 'Cardiomyopathy & Channelopathy 120-Gene NGS Panel' : 'Whole Exome Sequencing Trio');
      advice = 'Strong clinical indicators for an inherited genetic condition. We strongly advise a comprehensive Pre-Test Genetic Counseling consultation followed by high-depth targeted NGS sequencing.';
    } else if (score >= 2) {
      tier = 'Moderate Familial Risk Stratification';
      tierColor = 'text-orange-700 bg-orange-50 border-orange-200';
      meterWidth = '60%';
      recTest = 'Clinical Exome Sequencing / Expanded Carrier Screen';
      advice = 'Moderate risk factors identified. A clinical pedigree review by our genetic counselors will help delineate your specific risk inheritance model.';
    }

    resultBox.innerHTML = `
      <div class="p-6 rounded-2xl border ${tierColor}">
        <div class="flex items-center justify-between gap-2 mb-3">
          <span class="px-3 py-1 bg-white text-xs font-bold rounded-full border shadow-sm">${tier}</span>
          <span class="text-xs font-bold text-gray-500">Risk Score: ${score}/8</span>
        </div>
        
        <div class="w-full bg-gray-200 rounded-full h-2.5 mb-4 overflow-hidden">
          <div class="h-2.5 rounded-full ${score >= 4 ? 'bg-red-500' : (score >= 2 ? 'bg-brand-orange' : 'bg-green-500')}" style="width: ${meterWidth}"></div>
        </div>

        <h4 class="text-base sm:text-lg font-bold text-brand-black mb-2">Recommended Next Clinical Step</h4>
        <p class="text-xs sm:text-sm text-gray-700 leading-relaxed mb-4">${advice}</p>

        <div class="bg-white p-4 rounded-xl border border-gray-200 mb-5 flex items-center justify-between gap-3">
          <div>
            <span class="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">Recommended Diagnostic Assay</span>
            <span class="text-xs sm:text-sm font-bold text-brand-black">${recTest}</span>
          </div>
          <span class="px-2.5 py-1 bg-brand-tint text-brand-orange font-bold text-xs rounded-lg">High Diagnostic Yield</span>
        </div>

        <div class="flex flex-col sm:flex-row gap-3">
          <button onclick="window.openModal('modal-consult')" class="flex-1 py-3 px-4 bg-brand-orange hover:bg-orange-600 text-white text-xs font-bold rounded-xl shadow transition flex items-center justify-center gap-2">
            <i data-lucide="calendar" class="w-4 h-4"></i>
            <span>Schedule Pre-Test Genetic Counseling</span>
          </button>
          <button onclick="window.nextRiskQuizStep(1)" class="py-3 px-4 bg-white hover:bg-gray-100 text-gray-700 text-xs font-bold rounded-xl border border-gray-300 transition">
            <span>Retake Assessment</span>
          </button>
        </div>
      </div>
    `;
    initLucide();
  };

  // 22. Pharmacogenomics (PGx) Drug-Gene Interaction Explorer
  const pgxData = {
    clopidogrel: {
      name: 'Clopidogrel (Plavix)',
      gene: 'CYP2C19',
      phenotype: 'Poor Metabolizer (*2/*2 or *2/*3)',
      consequence: 'Reduced biotransformation to active thiol metabolite leading to subtherapeutic platelet inhibition and increased risk of Major Adverse Cardiovascular Events (MACE) and Stent Thrombosis.',
      cpic: 'CPIC Level A: Avoid clopidogrel. Prescribe alternative antiplatelet agent (Prasugrel or Ticagrelor) in absence of contraindications.'
    },
    warfarin: {
      name: 'Warfarin (Coumadin)',
      gene: 'CYP2C9 & VKORC1',
      phenotype: 'CYP2C9*2/*3 & VKORC1 -1639G>A High Sensitivity',
      consequence: 'Significantly impaired S-warfarin clearance and increased vitamin K epoxide reductase inhibition leading to profound bleeding vulnerability at standard starting doses.',
      cpic: 'CPIC Level A: Calculate individualized starting dose using pharmacogenetic algorithm. Reduce initial dosage by 40-60% with frequent INR monitoring.'
    },
    tamoxifen: {
      name: 'Tamoxifen',
      gene: 'CYP2D6',
      phenotype: 'CYP2D6 Poor Metabolizer (*4/*4 or *4/*5)',
      consequence: 'Markedly decreased bioactivation into active anti-estrogen metabolite Endoxifen, resulting in higher risk of breast cancer recurrence and decreased event-free survival.',
      cpic: 'CPIC Level A: Recommend alternative hormonal therapy such as Aromatase Inhibitors (for postmenopausal patients) or consider high-dose tamoxifen under monitoring.'
    },
    fluorouracil: {
      name: '5-Fluorouracil (5-FU) / Capecitabine',
      gene: 'DPYD',
      phenotype: 'DPYD Intermediate / Poor Metabolizer (*2A, c.2846A>T)',
      consequence: 'Severe reduction in dihydropyrimidine dehydrogenase activity resulting in life-threatening drug accumulation, severe myelosuppression, mucositis, and neurotoxicity.',
      cpic: 'CPIC Level A: Mandatory 50% initial dose reduction for intermediate metabolizers; avoid 5-FU/Capecitabine entirely for complete DPYD deficiency.'
    },
    carbamazepine: {
      name: 'Carbamazepine (Tegretol)',
      gene: 'HLA-B*15:02',
      phenotype: 'Positive Carrier Status',
      consequence: 'Extremely elevated risk (>100-fold) of Stevens-Johnson Syndrome (SJS) and Toxic Epidermal Necrolysis (TEN) upon initial medication exposure.',
      cpic: 'CPIC Level A: Avoid carbamazepine in HLA-B*15:02 positive patients unless benefits clearly outweigh severe dermatologic risks. Test before first prescription.'
    }
  };

  window.selectPgxDrug = (drugKey) => {
    document.querySelectorAll('.pgx-drug-btn').forEach(btn => {
      if (btn.getAttribute('data-drug') === drugKey) {
        btn.classList.add('bg-brand-orange', 'text-white', 'border-brand-orange');
        btn.classList.remove('bg-white', 'text-gray-700', 'border-gray-200');
      } else {
        btn.classList.remove('bg-brand-orange', 'text-white', 'border-brand-orange');
        btn.classList.add('bg-white', 'text-gray-700', 'border-gray-200');
      }
    });

    const d = pgxData[drugKey] || pgxData.clopidogrel;
    const detailEl = document.getElementById('pgx-detail-container');
    if (detailEl) {
      detailEl.innerHTML = `
        <div class="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-100">
            <div>
              <span class="text-xs font-bold text-brand-orange uppercase tracking-wider">Target Medication</span>
              <h4 class="text-xl font-black text-brand-black">${d.name}</h4>
            </div>
            <div class="text-right">
              <span class="text-xs font-bold text-gray-500 block">Associated Gene</span>
              <span class="px-3 py-1 bg-brand-tint text-brand-orange font-mono font-bold text-xs rounded-full border border-orange-200">${d.gene}</span>
            </div>
          </div>

          <div class="bg-gray-50 p-4 rounded-xl border border-gray-100">
            <span class="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">High-Risk Metabolic Phenotype</span>
            <span class="text-xs font-bold text-brand-black">${d.phenotype}</span>
          </div>

          <div class="bg-red-50 p-4 rounded-xl border border-red-200">
            <span class="text-xs font-bold text-red-700 uppercase tracking-wider block mb-1 flex items-center gap-1.5">
              <i data-lucide="alert-triangle" class="w-3.5 h-3.5"></i>
              <span>Clinical Consequence & Toxicity Vulnerability</span>
            </span>
            <p class="text-xs text-gray-800 leading-relaxed">${d.consequence}</p>
          </div>

          <div class="bg-brand-tint/80 p-4 rounded-xl border border-orange-200">
            <span class="text-xs font-bold text-brand-orange uppercase tracking-wider block mb-1 flex items-center gap-1.5">
              <i data-lucide="shield-check" class="w-3.5 h-3.5"></i>
              <span>Clinical Pharmacogenetics (CPIC) Guidelines</span>
            </span>
            <p class="text-xs text-gray-800 leading-relaxed">${d.cpic}</p>
          </div>

          <div class="pt-2 flex justify-end">
            <button onclick="window.bookSpecificTest('SMG-PGX-01', 'Comprehensive Pharmacogenomics (PGx) Panel')" class="py-2.5 px-5 bg-brand-orange hover:bg-orange-600 text-white text-xs font-bold rounded-xl shadow transition flex items-center gap-2">
              <i data-lucide="calendar-check" class="w-4 h-4"></i>
              <span>Order PGx Panel for ${d.name}</span>
            </button>
          </div>
        </div>
      `;
      initLucide();
    }
  };

  // 23. Interactive Tabbed Laboratory Instrumentation Console
  const instrumentSpecs = {
    novaseq: {
      name: 'Illumina NovaSeq 6000 & NextSeq 550 Dx',
      category: 'Ultra-High Throughput Next-Generation Sequencing (NGS)',
      specs: [
        { label: 'Sequencing Chemistry', value: '2-Channel & 4-Channel SBS Chemistry with Patterned Flow Cells' },
        { label: 'Quality Score (Q30)', value: '> 85% Bases Above Q30 (>99.9% Base Accuracy)' },
        { label: 'Maximum Data Yield', value: 'Up to 6 Terabases per single sequencing run' },
        { label: 'Target Mean Depth', value: '> 100x Exomes / > 500x Somatic Oncology Pan-Cancer Panels' }
      ],
      desc: 'Powers our Whole Exome, Clinical Exome, and Non-Invasive Prenatal Testing (NIPT) workflows with unprecedented depth, uniformity of coverage, and base calling fidelity.',
      icon: 'dna'
    },
    tapestation: {
      name: 'Agilent 4200 TapeStation & Bioanalyzer',
      category: 'Automated Microfluidic Nucleic Acid Integrity Analysis',
      specs: [
        { label: 'Sample Throughput', value: '1 to 96 samples per automated run in 90 seconds/sample' },
        { label: 'Assay Sensitivity', value: '100 pg/µl for high-sensitivity RNA & cfDNA ScreenTapes' },
        { label: 'Quality Metric', value: 'Automated RNA Integrity Number (RIN > 7.0) and DIN calculation' },
        { label: 'Size Range', value: '35 to 60,000 base pairs with precise fragment sizing' }
      ],
      desc: 'Guarantees pre-analytical quality assurance for fragmented FFPE tumor biopsies, amniotic fluid cfDNA, and clinical exome library preparation.',
      icon: 'activity'
    },
    qubit: {
      name: 'Qubit 4 Fluorometer & Nanodrop Spectrophotometer',
      category: 'High-Precision Molecular Concentration Fluorometry',
      specs: [
        { label: 'Assay Target', value: 'Selective dsDNA, ssDNA, RNA, and microRNA quantification' },
        { label: 'Dynamic Detection Limit', value: '10 pg/µl to 1,000 ng/µl' },
        { label: 'Purity Ratio Validation', value: 'A260/A280 (1.8 - 2.0) and A260/A230 spectral profiling' },
        { label: 'Volume Requirement', value: '1 µl minimal sample input' }
      ],
      desc: 'Prevents sample loss while verifying that every diagnostic sample meets exact molecular concentration thresholds before library construction.',
      icon: 'flask-round'
    },
    abi3500: {
      name: 'Applied Biosystems 3500 Genetic Analyzer',
      category: 'Gold-Standard Capillary Electrophoresis & Sanger Sequencing',
      specs: [
        { label: 'Capillary Array', value: '8-Capillary automated electrophoresis system' },
        { label: 'Sequencing Applications', value: 'Sanger Point Mutation Validation, MLPA, QF-PCR MCC' },
        { label: 'Read Length Resolution', value: 'Single-base resolution up to 850 base pairs' },
        { label: 'Validation Protocol', value: '100% confirmation of NGS pathogenic variants prior to report sign-off' }
      ],
      desc: 'Provides the clinical gold-standard orthogonal validation for rare disease mutations, familial segregation studies, and prenatal aneuploidy QF-PCR screening.',
      icon: 'binary'
    },
    hpc: {
      name: 'High-Performance Genomics Compute & GATK Cloud Infrastructure',
      category: 'Bioinformatics HPC Cluster & GRCh38 Pipeline',
      specs: [
        { label: 'Compute Architecture', value: '128-Core High-Memory HPC Nodes with Dual Redundant NVMe SSDs' },
        { label: 'Pipeline Standards', value: 'BWA-MEM, GATK 4.0 Best Practices, DeepVariant Deep Learning' },
        { label: 'Annotation Databases', value: 'gnomAD v4, ClinVar, OMIM, REVEL, SpliceAI, HGMD, CIViC' },
        { label: 'Data Security', value: 'Encrypted storage compliant with HIPAA and ISO 27001 standards' }
      ],
      desc: 'Executes rapid tertiary bioinformatic analysis, structural variant calling, copy number variation (CNV) detection, and automated ACMG classification curation.',
      icon: 'server'
    }
  };

  window.selectInstrumentTab = (instId) => {
    document.querySelectorAll('.instrument-tab-btn').forEach(btn => {
      if (btn.getAttribute('data-inst') === instId) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    const inst = instrumentSpecs[instId] || instrumentSpecs.novaseq;
    const box = document.getElementById('instrument-detail-content');
    if (box) {
      box.innerHTML = `
        <div class="bg-brand-black text-white p-6 sm:p-8 rounded-3xl border border-gray-800 shadow-xl space-y-6">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-2xl bg-brand-orange text-white flex items-center justify-center shrink-0">
              <i data-lucide="${inst.icon}" class="w-6 h-6"></i>
            </div>
            <div>
              <span class="text-xs font-bold text-brand-orange uppercase tracking-wider">${inst.category}</span>
              <h4 class="text-xl sm:text-2xl font-black text-white">${inst.name}</h4>
            </div>
          </div>

          <p class="text-xs sm:text-sm text-gray-300 leading-relaxed">${inst.desc}</p>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            ${inst.specs.map(s => `
              <div class="bg-gray-900/90 p-3.5 rounded-xl border border-gray-800">
                <span class="text-[11px] font-bold text-gray-400 block mb-1 uppercase tracking-wider">${s.label}</span>
                <span class="text-xs font-bold text-gray-100">${s.value}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;
      initLucide();
    }
  };

  // 24. Speed-Dial Floating Quick Action Menu
  window.toggleSpeedDial = () => {
    const container = document.getElementById('speedDialContainer');
    if (container) {
      container.classList.toggle('open');
      const icon = container.querySelector('.speed-dial-trigger i');
      if (icon) {
        if (container.classList.contains('open')) {
          icon.setAttribute('data-lucide', 'x');
        } else {
          icon.setAttribute('data-lucide', 'plus');
        }
        initLucide();
      }
    }
  };

  // 25. One-Click Copy to Clipboard Utility
  window.copyToClipboard = (text, label = 'Information') => {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => {
        window.showToast(`${label} copied to clipboard!`);
      }).catch(() => {
        window.showToast(`${label} copied!`);
      });
    } else {
      // Fallback
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.opacity = '0';
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand('copy');
        window.showToast(`${label} copied to clipboard!`);
      } catch (err) {
        window.showToast(`${label} copied!`);
      }
      document.body.removeChild(textArea);
    }
  };

  // 26. Reference 1: FAQ Interactive Accordion, Filter Tabs & Live Search
  const initFaqSystem = () => {
    const searchInput = document.getElementById('faqSearchInput');
    const catButtons = document.querySelectorAll('.faq-cat-btn');
    const faqCards = document.querySelectorAll('.faq-card');

    if (!faqCards.length) return;

    // Toggle card accordion
    faqCards.forEach((card, index) => {
      const header = card.querySelector('.faq-card-header');
      if (header) {
        header.addEventListener('click', () => {
          const isOpen = card.classList.contains('open');
          
          // Close others for neat single accordion view (or leave toggleable)
          faqCards.forEach(c => {
            if (c !== card) {
              c.classList.remove('open');
              const ch = c.querySelector('.faq-chevron-icon');
              if (ch) ch.style.transform = 'rotate(0deg)';
            }
          });

          if (isOpen) {
            card.classList.remove('open');
            const ch = card.querySelector('.faq-chevron-icon');
            if (ch) ch.style.transform = 'rotate(0deg)';
          } else {
            card.classList.add('open');
            const ch = card.querySelector('.faq-chevron-icon');
            if (ch) ch.style.transform = 'rotate(180deg)';
          }
        });
      }

      // Open first item by default on load (matching Reference 1)
      if (index === 0 && !card.classList.contains('open')) {
        card.classList.add('open');
        const ch = card.querySelector('.faq-chevron-icon');
        if (ch) ch.style.transform = 'rotate(180deg)';
      }
    });

    // Category Filtering
    let activeCategory = 'all';

    const filterFaqs = () => {
      const query = (searchInput ? searchInput.value : '').toLowerCase().trim();

      faqCards.forEach(card => {
        const cat = card.getAttribute('data-category') || 'all';
        const text = card.textContent.toLowerCase();

        const matchesCat = (activeCategory === 'all' || cat === activeCategory);
        const matchesQuery = !query || text.includes(query);

        if (matchesCat && matchesQuery) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    };

    catButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        catButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeCategory = btn.getAttribute('data-category') || 'all';
        filterFaqs();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', filterFaqs);
    }
  };

  // 24. Reagents & Diagnostic Kits Interactive Engine
  const initReagentEngine = () => {
    // A. Reagent Volume & Discount Calculator
    const sliderExtractions = document.getElementById('reagent-slider-extractions');
    const sliderPcr = document.getElementById('reagent-slider-pcr');
    const sliderBct = document.getElementById('reagent-slider-bct');

    const displayExtractions = document.getElementById('reagent-display-extractions');
    const displayPcr = document.getElementById('reagent-display-pcr');
    const displayBct = document.getElementById('reagent-display-bct');

    const totalEstimateEl = document.getElementById('reagent-estimated-total');
    const savingsEl = document.getElementById('reagent-estimated-savings');
    const discountTierEl = document.getElementById('reagent-discount-tier');

    const updateReagentCalculator = () => {
      if (!sliderExtractions || !sliderPcr || !sliderBct) return;

      const extractions = parseInt(sliderExtractions.value, 10) || 500;
      const pcr = parseInt(sliderPcr.value, 10) || 1000;
      const bctPacks = parseInt(sliderBct.value, 10) || 2; // packs of 100

      if (displayExtractions) displayExtractions.textContent = `${extractions.toLocaleString('en-IN')} Tests / Month`;
      if (displayPcr) displayPcr.textContent = `${pcr.toLocaleString('en-IN')} Rxns / Month`;
      if (displayBct) displayBct.textContent = `${(bctPacks * 100).toLocaleString('en-IN')} Tubes (${bctPacks} ${bctPacks === 1 ? 'Pack' : 'Packs'})`;

      // Base Rates (INR per unit)
      // Extraction: ~INR 120/prep base
      // PCR Master Mix: ~INR 45/reaction base
      // Streck BCT: ~INR 480/tube = INR 48,000/pack base
      const rawCost = (extractions * 120) + (pcr * 45) + (bctPacks * 48000);

      // Tiered discount based on total volume
      let discountRate = 0.10; // Default 10%
      let tierLabel = '10% Standard Lab Tier';

      const totalMonthlyUnits = extractions + pcr + (bctPacks * 50);
      if (totalMonthlyUnits >= 5000) {
        discountRate = 0.28;
        tierLabel = '28% Apex Enterprise Tier';
      } else if (totalMonthlyUnits >= 3000) {
        discountRate = 0.22;
        tierLabel = '22% Premier Hospital Tier';
      } else if (totalMonthlyUnits >= 1500) {
        discountRate = 0.18;
        tierLabel = '18% Institutional Tier';
      } else if (totalMonthlyUnits >= 800) {
        discountRate = 0.14;
        tierLabel = '14% Diagnostic Center Tier';
      }

      const discountedCost = Math.round(rawCost * (1 - discountRate));
      const savings = Math.round(rawCost * discountRate);

      if (totalEstimateEl) {
        totalEstimateEl.textContent = `INR ${discountedCost.toLocaleString('en-IN')}`;
      }
      if (savingsEl) {
        savingsEl.textContent = `Save INR ${savings.toLocaleString('en-IN')} / mo (${Math.round(discountRate * 100)}% Discount)`;
      }
      if (discountTierEl) {
        discountTierEl.textContent = tierLabel;
      }
    };

    if (sliderExtractions) sliderExtractions.addEventListener('input', updateReagentCalculator);
    if (sliderPcr) sliderPcr.addEventListener('input', updateReagentCalculator);
    if (sliderBct) sliderBct.addEventListener('input', updateReagentCalculator);

    updateReagentCalculator();

    // B. Reagent Catalog Live Filtering
    const reagentSearch = document.getElementById('reagent-catalog-search');
    const reagentCatTabs = document.querySelectorAll('.reagent-category-tab');
    const reagentCards = document.querySelectorAll('.reagent-product-card');

    let activeReagentCat = 'all';

    const filterReagents = () => {
      const query = reagentSearch ? reagentSearch.value.toLowerCase().trim() : '';

      reagentCards.forEach(card => {
        const category = card.getAttribute('data-category') || 'all';
        const text = card.textContent.toLowerCase();
        const sku = (card.getAttribute('data-sku') || '').toLowerCase();

        const matchesCat = (activeReagentCat === 'all' || category.includes(activeReagentCat));
        const matchesQuery = !query || text.includes(query) || sku.includes(query);

        if (matchesCat && matchesQuery) {
          card.classList.remove('hidden');
          card.style.display = '';
        } else {
          card.classList.add('hidden');
          card.style.display = 'none';
        }
      });
    };

    if (reagentSearch) {
      reagentSearch.addEventListener('input', filterReagents);
    }

    reagentCatTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        reagentCatTabs.forEach(t => {
          t.classList.remove('bg-brand-orange', 'text-white');
          t.classList.add('bg-white', 'text-gray-700');
        });
        tab.classList.add('bg-brand-orange', 'text-white');
        tab.classList.remove('bg-white', 'text-gray-700');

        activeReagentCat = tab.getAttribute('data-category') || 'all';
        filterReagents();
      });
    });

    // C. Reagent Quote Selector Helper
    window.selectReagentForRFQ = (sku, title) => {
      const rfqForm = document.getElementById('rfq-form');
      const rfqCategorySelect = document.getElementById('rfq-category-select');
      const rfqNotes = document.getElementById('rfq-volume-notes');

      if (rfqNotes) {
        rfqNotes.value = `Selected Item: [${sku}] ${title}\nEstimated Monthly Requirement: `;
        rfqNotes.focus();
      }

      if (rfqCategorySelect) {
        // Auto select closest option
        for (let i = 0; i < rfqCategorySelect.options.length; i++) {
          if (title.toLowerCase().includes('extraction') && rfqCategorySelect.options[i].text.includes('Extraction')) {
            rfqCategorySelect.selectedIndex = i;
            break;
          } else if (title.toLowerCase().includes('pcr') && rfqCategorySelect.options[i].text.includes('PCR')) {
            rfqCategorySelect.selectedIndex = i;
            break;
          } else if (title.toLowerCase().includes('bct') && rfqCategorySelect.options[i].text.includes('BCT')) {
            rfqCategorySelect.selectedIndex = i;
            break;
          } else if (title.toLowerCase().includes('vtm') && rfqCategorySelect.options[i].text.includes('VTM')) {
            rfqCategorySelect.selectedIndex = i;
            break;
          }
        }
      }

      if (rfqForm) {
        rfqForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      if (window.showToast) {
        window.showToast(`Selected "${title}" for RFQ quotation.`);
      }
    };

    // D. Reagent RFQ Form Submission
    const reagentQuoteForm = document.getElementById('reagentQuoteForm');
    if (reagentQuoteForm) {
      reagentQuoteForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const submitBtn = reagentQuoteForm.querySelector('button[type="submit"]');
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = '<i data-lucide="loader-2" class="w-4 h-4 animate-spin"></i><span>Generating Quotation...</span>';
          initLucide();
        }

        setTimeout(() => {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i data-lucide="check" class="w-4 h-4"></i><span>Quotation Request Received!</span>';
            submitBtn.classList.remove('bg-brand-orange');
            submitBtn.classList.add('bg-emerald-600');
            initLucide();
          }

          if (window.showToast) {
            window.showToast('Your institutional reagent quotation has been dispatched to our procurement desk. We will connect within 2 business hours.');
          }

          setTimeout(() => {
            reagentQuoteForm.reset();
            if (submitBtn) {
              submitBtn.innerHTML = '<span>Generate RFQ & Send Institutional Quote</span><i data-lucide="send" class="w-4 h-4"></i>';
              submitBtn.classList.remove('bg-emerald-600');
              submitBtn.classList.add('bg-brand-orange');
              initLucide();
            }
          }, 4000);
        }, 1200);
      });
    }
  };

  // ==========================================================================
  // INTERACTIVE APPOINTMENT SCHEDULING ENGINE (Calendar & Confirmation System)
  // ==========================================================================
  function initAppointmentBookingEngine() {
    const bookingModal = document.getElementById('modal-book-test');
    if (!bookingModal) return;

    const formView = document.getElementById('booking-form-view');
    const confirmView = document.getElementById('booking-confirmation-view');
    const form = document.getElementById('bookAppointmentForm');
    const monthSelect = document.getElementById('booking-month-select');
    const yearSelect = document.getElementById('booking-year-select');
    const calendarGrid = document.getElementById('booking-calendar-grid');
    const timeSlotsGrid = document.getElementById('booking-time-slots-grid');

    const monthNames = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

    // Booking state
    const today = new Date();
    const state = {
      year: today.getFullYear(),
      month: today.getMonth(),
      selectedDay: 17, // default selected day matching reference screenshot
      selectedSlot: '13:30 pm'
    };

    // Initialize selectors to state
    if (monthSelect) monthSelect.value = state.month;
    if (yearSelect) yearSelect.value = state.year;

    // Render Calendar
    function renderCalendar() {
      if (!calendarGrid) return;
      calendarGrid.innerHTML = '';

      const firstDayOfMonth = new Date(state.year, state.month, 1);
      const daysInMonth = new Date(state.year, state.month + 1, 0).getDate();
      const daysInPrevMonth = new Date(state.year, state.month, 0).getDate();

      // Get starting day index where Monday = 0, Sunday = 6
      let startDay = firstDayOfMonth.getDay() - 1;
      if (startDay === -1) startDay = 6; // Sunday

      // 1. Previous month trailing days
      for (let i = startDay - 1; i >= 0; i--) {
        const dayNum = daysInPrevMonth - i;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'calendar-day-btn muted';
        btn.textContent = dayNum;
        calendarGrid.appendChild(btn);
      }

      // 2. Current month days
      const isCurrentMonthYear = (today.getFullYear() === state.year && today.getMonth() === state.month);

      for (let day = 1; day <= daysInMonth; day++) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'calendar-day-btn';
        btn.textContent = day;

        // Highlight today's date or reference marker (13 in reference)
        if (day === 13) {
          btn.classList.add('today');
        }

        if (day === state.selectedDay) {
          btn.classList.add('selected');
        }

        btn.addEventListener('click', () => {
          state.selectedDay = day;
          document.querySelectorAll('.calendar-day-btn').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
        });

        calendarGrid.appendChild(btn);
      }

      // 3. Next month leading days to complete grid (up to 35 or 42 cells)
      const totalRendered = startDay + daysInMonth;
      const remaining = (totalRendered <= 35 ? 35 : 42) - totalRendered;
      for (let nextDay = 1; nextDay <= remaining; nextDay++) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'calendar-day-btn muted';
        btn.textContent = nextDay;
        calendarGrid.appendChild(btn);
      }
    }

    // Month & Year change listeners
    if (monthSelect) {
      monthSelect.addEventListener('change', (e) => {
        state.month = parseInt(e.target.value, 10);
        renderCalendar();
      });
    }

    if (yearSelect) {
      yearSelect.addEventListener('change', (e) => {
        state.year = parseInt(e.target.value, 10);
        renderCalendar();
      });
    }

    // Time Slot selection
    if (timeSlotsGrid) {
      timeSlotsGrid.addEventListener('click', (e) => {
        const slotBtn = e.target.closest('.booking-time-slot-btn');
        if (!slotBtn) return;
        state.selectedSlot = slotBtn.getAttribute('data-slot') || slotBtn.textContent.trim();
        timeSlotsGrid.querySelectorAll('.booking-time-slot-btn').forEach(b => b.classList.remove('selected'));
        slotBtn.classList.add('selected');
      });
    }

    function getEndTimeSlot(slotStr) {
      if (slotStr.includes('10:30')) return '11:30 am';
      if (slotStr.includes('12:00')) return '01:00 pm';
      if (slotStr.includes('13:30')) return '14:30 pm';
      if (slotStr.includes('14:30')) return '15:30 pm';
      if (slotStr.includes('16:00')) return '17:00 pm';
      if (slotStr.includes('17:30')) return '18:30 pm';
      if (slotStr.includes('18:30')) return '19:30 pm';
      return '1 Hour Session';
    }

    // Form Submission & Confirmation Transition
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameInput = document.getElementById('patientName');
        const phoneInput = document.getElementById('patientPhone');
        const testSelect = document.getElementById('booking-test-select');
        const modeSelect = document.getElementById('booking-mode-select');

        const name = nameInput ? nameInput.value.trim() : 'Patient';
        const testName = testSelect ? testSelect.value : 'Clinical Diagnostic Test';
        const modeName = modeSelect ? modeSelect.value : 'Online Video';

        // Generate Booking Reference Number (matching Reference 2 format)
        const bookingNo = '23058950' + Math.floor(100 + Math.random() * 900);

        // Format Date: e.g. "Wednesday 25 June 2026"
        const selectedDateObj = new Date(state.year, state.month, state.selectedDay);
        const dayOfWeekStr = dayNames[selectedDateObj.getDay()];
        const monthNameStr = monthNames[state.month];
        const formattedDate = `${dayOfWeekStr} ${state.selectedDay} ${monthNameStr} ${state.year}`;

        // Format Time Range: e.g. "10.00 am - 11.00 am" or "13:30 pm - 14:30 pm"
        const formattedTime = `${state.selectedSlot} - ${getEndTimeSlot(state.selectedSlot)}`;

        // Populate Confirmation Card
        const receiptBookingNo = document.getElementById('receipt-booking-no');
        const receiptDoctorTest = document.getElementById('receipt-doctor-test');
        const receiptConsultMode = document.getElementById('receipt-consult-mode');
        const receiptDate = document.getElementById('receipt-date');
        const receiptTime = document.getElementById('receipt-time');

        if (receiptBookingNo) receiptBookingNo.textContent = bookingNo;
        if (receiptDoctorTest) receiptDoctorTest.textContent = testName;
        if (receiptConsultMode) receiptConsultMode.textContent = modeName;
        if (receiptDate) receiptDate.textContent = formattedDate;
        if (receiptTime) receiptTime.textContent = formattedTime;

        // Switch to Confirmation View
        if (formView) formView.classList.add('hidden');
        if (confirmView) confirmView.classList.remove('hidden');

        // Scroll to top of modal card
        const card = bookingModal.querySelector('.booking-modal-card');
        if (card) card.scrollTop = 0;

        initLucide();
        if (window.showToast) {
          window.showToast(`Booking Confirmed! Reference #${bookingNo} scheduled for ${name} on ${formattedDate}.`);
        }
      });
    }

    // Confirmation Actions
    const btnHome = document.getElementById('receipt-btn-home');
    if (btnHome) {
      btnHome.addEventListener('click', () => {
        window.closeModal('modal-book-test');
        resetBookingViews();
      });
    }

    const btnSchedule = document.getElementById('receipt-btn-schedule');
    if (btnSchedule) {
      btnSchedule.addEventListener('click', () => {
        if (window.showToast) {
          window.showToast('Generating official Appointment Requisition Slip PDF...');
        }
        setTimeout(() => {
          window.print();
        }, 600);
      });
    }

    function resetBookingViews() {
      if (formView) formView.classList.remove('hidden');
      if (confirmView) confirmView.classList.add('hidden');
      if (form) form.reset();
    }

    // Reset when modal opens
    window.resetAppointmentModal = () => {
      resetBookingViews();
      renderCalendar();
    };

    // Initial render
    renderCalendar();
  }

  initReagentEngine();
  initAppointmentBookingEngine();
});



