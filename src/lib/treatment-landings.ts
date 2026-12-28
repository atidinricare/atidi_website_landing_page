export interface TreatmentLandingConfig {
  slug: string
  aliases: string[]
  seo: {
    title: string
    description: string
    keywords: string
    canonical: string
  }
  data: any
}

export const TREATMENT_LANDINGS: Record<string, TreatmentLandingConfig> = {
  'dental-implants-hyderabad': {
    slug: 'dental-implants-hyderabad',
    aliases: ['dental-implants', 'dental-implants-hyderabad'],
    seo: {
      title: 'Dental Implants in Hyderabad | Cost & Best Clinic | Atidi',
      description:
        'Permanent dental implants in Hyderabad by specialist implantologists. CBCT planning, premium implant brands and transparent cost. NRI-friendly scheduling.',
      keywords:
        'dental implants in hyderabad, dental implants cost in hyderabad, best dental implant clinic in hyderabad, single tooth implant hyderabad, dental implants for nri',
      canonical: '/dental-implants-hyderabad',
    },
    data: {
      hero: {
        eyebrow: 'Dental Implants · Hyderabad',
        headline: 'Dental Implants in Hyderabad – Permanent Teeth, Planned Around Your Life',
        subheadline:
          'Planned and placed by specialist implantologists using 3D CBCT scans, premium implant brands, and transparent pricing for local patients and NRIs.',
        ctaPrimary: {
          label: 'Get Your Implant Cost Estimate',
          link: '/consultation?type=estimate',
        },
        ctaSecondary: {
          label: 'WhatsApp Your X-ray for a Free Plan',
          link: 'https://wa.me/919030991859',
        },
      },
      intro: {
        eyebrow: 'Permanent Tooth Replacement',
        heading: 'The closest thing to a natural tooth.',
        content:
          'Missing a tooth affects more than your smile. It changes how you chew, how you speak and, over time, the shape of your jaw. Dental implants are the closest thing to a natural tooth that modern dentistry offers – a titanium root fixed into the jawbone, topped with a custom crown that looks, feels and functions like your own tooth. At Atidi NRI Care, dental implants in Hyderabad are planned and placed by specialist implantologists using 3D CBCT scans, so every implant is positioned precisely for strength and long-term success.\nWhether you need a single tooth replaced, several teeth restored or a complete set of fixed teeth, we offer clear treatment plans, honest pricing and schedules that work for both local patients and NRIs visiting Hyderabad.',
      },
      overview: {
        heading: 'What Is a Dental Implant?',
        content:
          'A dental implant has three parts. The implant post, made of biocompatible titanium or zirconia, is placed into the jawbone where it fuses with the bone over a few months – a process called osseointegration. An abutment connects the post to the visible tooth. Finally, a custom-made crown in zirconia or porcelain completes the restoration. Because the implant is anchored in bone, it does not slip like a denture and does not require grinding down healthy neighbouring teeth like a bridge.',
      },
      benefits: {
        eyebrow: 'Key Advantages',
        heading: 'Benefits of Dental Implants',
        items: [
          {
            title: 'Natural look & feel',
            description: 'Look and feel like natural teeth, with crowns colour-matched to your smile.',
          },
          {
            title: 'Full chewing ability',
            description: 'Restore full chewing ability so you can enjoy all your favourite foods again.',
          },
          {
            title: 'Prevents jawbone loss',
            description: 'Prevent bone loss in the jaw that happens after tooth loss.',
          },
          {
            title: 'Protects neighbouring teeth',
            description: 'No grinding or support needed from adjacent healthy teeth.',
          },
          {
            title: 'Long-lasting solution',
            description: 'With good care, dental implants can last for decades.',
          },
          {
            title: 'Easy to maintain',
            description: 'Brush and floss just like natural teeth with routine check-ups.',
          },
        ],
      },
      midCta: {
        heading: 'Find out if you are a candidate for implants.',
        subheading: 'Book a CBCT scan and specialist consultation – call +91 90309 91859.',
        button: {
          label: 'Call +91 90309 91859',
          link: 'tel:+919030991859',
        },
      },
      pricing: {
        eyebrow: 'Transparent Pricing',
        heading: 'Dental Implants Cost in Hyderabad',
        intro:
          'The cost of dental implants in Hyderabad depends on the implant brand, the number of implants, whether bone grafting or a sinus lift is needed, and the type of crown you choose. At Atidi NRI Care, you receive a written, itemised quote after your examination – no hidden charges for scans, abutments or follow-up visits.',
        rows: [
          { treatment: 'Single tooth implant with crown (standard implant systems)', indiaCost: '₹25,000 – ₹45,000' },
          { treatment: 'Premium implant with zirconia crown (Swiss / US / German brands)', indiaCost: '₹45,000 – ₹80,000' },
          { treatment: 'Bone grafting (if required)', indiaCost: '₹8,000 – ₹25,000' },
          { treatment: 'Sinus lift (if required)', indiaCost: '₹20,000 – ₹45,000' },
          { treatment: 'Immediate loading implants (for suitable cases)', indiaCost: 'Shared after assessment' },
        ],
        disclaimer:
          'For NRIs, dental implants in Hyderabad typically cost a fraction of the price in the US, UK or Australia, without compromising on the implant brands or the specialist expertise used.',
      },
      steps: {
        heading: 'The Dental Implant Procedure, Step by Step',
        items: [
          {
            title: 'Consultation and 3D CBCT scan',
            description: 'We assess bone height, width and quality and plan the exact implant position digitally.',
          },
          {
            title: 'Treatment plan',
            description: 'You receive a written plan explaining implant type, timeline and cost.',
          },
          {
            title: 'Implant placement',
            description: 'A short procedure under local anaesthesia; most patients describe it as easier than an extraction.',
          },
          {
            title: 'Healing phase',
            description: '6 to 12 weeks for the implant to fuse with the bone. A temporary tooth can be provided for front teeth.',
          },
          {
            title: 'Final crown',
            description: 'A digital scan is taken and your custom crown is fixed in place.',
          },
          {
            title: 'Review and maintenance',
            description: 'Periodic check-ups to keep your implant healthy for life.',
          },
        ],
      },
      nriSection: {
        eyebrow: 'NRI Care',
        heading: 'Dental Implants for NRI Patients',
        content:
          'If you are visiting Hyderabad for a limited time, implant treatment can be planned in two trips. On the first visit we complete the scan, any extractions and implant placement. After healing, often during your next visit, we fix the final crown. In suitable cases, immediate-loading implants allow a fixed tooth within days. Before you fly, share your OPG or CBCT scan with us on WhatsApp and our implantologist will send a provisional plan and estimate.',
      },
      candidateSection: {
        eyebrow: 'Eligibility',
        heading: 'Who Is a Good Candidate?',
        content:
          'Most healthy adults with one or more missing teeth can receive implants. Patients with diabetes, a history of smoking or bone loss can often still be treated with the right planning, bone grafting or specific implant designs. Our implantologist will review your medical history and scan to recommend the safest option.',
      },
      whyChoose: {
        heading: 'Why Choose Atidi NRI Care for Dental Implants in Hyderabad?',
        items: [
          { title: 'Implants placed by MDS specialists in prosthodontics, implantology or oral surgery.' },
          { title: 'CBCT-guided planning for precise, predictable placement.' },
          { title: 'Internationally recognised implant brands with warranty cards.' },
          { title: 'Transparent pricing with a written estimate before treatment begins.' },
          { title: 'Flexible scheduling and remote follow-ups for NRIs.' },
        ],
      },
      faqs: [
        {
          q: 'Is dental implant surgery painful?',
          a: 'The procedure is done under local anaesthesia, so you will not feel pain during placement. Mild soreness for two to three days afterwards is normal and managed with simple medication.',
        },
        {
          q: 'How long do dental implants last?',
          a: 'With good oral hygiene and regular check-ups, dental implants can last 20 years or more. The crown may need replacement after many years due to normal wear.',
        },
        {
          q: 'How long does the full implant process take?',
          a: 'Typically 2 to 4 months from placement to final crown. Immediate implants can shorten this for suitable cases.',
        },
        {
          q: 'Can I get an implant if I lost my tooth years ago?',
          a: 'Yes. If some bone has been lost, bone grafting can rebuild the area so an implant can be placed safely.',
        },
      ],
      closing: {
        heading: 'Book Your Dental Implant Consultation',
        subheading:
          'Replace missing teeth with a solution built to last. Meet our implant specialists, get a 3D scan and receive a clear plan and cost estimate – all in one visit.',
        button: {
          label: 'Book Your Implant Consultation',
          link: '/consultation?type=estimate',
        },
        whatsappLabel: 'WhatsApp Your X-ray',
      },
    },
  },

  'full-mouth-dental-implants-hyderabad': {
    slug: 'full-mouth-dental-implants-hyderabad',
    aliases: ['full-mouth-makeover', 'full-mouth-dental-implants-hyderabad'],
    seo: {
      title: 'Full Mouth Dental Implants in Hyderabad | Atidi NRI Care',
      description:
        'Full mouth dental implants in Hyderabad for a complete set of fixed teeth. Specialist-led full mouth rehabilitation, CBCT planning and NRI-friendly timelines.',
      keywords:
        'full mouth dental implants in hyderabad, full mouth dental implants cost hyderabad, full mouth rehabilitation hyderabad, fixed teeth implants hyderabad, implant supported dentures hyderabad',
      canonical: '/full-mouth-dental-implants-hyderabad',
    },
    data: {
      hero: {
        eyebrow: 'Full Mouth Rehabilitation · Hyderabad',
        headline: 'Full Mouth Dental Implants in Hyderabad – A Complete Set of Fixed Teeth',
        subheadline:
          'Specialist-led full mouth rehabilitation with 3D CBCT planning, fixed teeth anchored securely to implants, and NRI-friendly two-visit timelines.',
        ctaPrimary: {
          label: 'Book Your Full Mouth Assessment',
          link: '/consultation?type=estimate',
        },
        ctaSecondary: {
          label: 'Send Your OPG on WhatsApp',
          link: 'https://wa.me/919030991859',
        },
      },
      intro: {
        eyebrow: 'Fixed Full-Arch Restoration',
        heading: 'Eat, speak, and smile without loose dentures.',
        content:
          'Living with many missing teeth, failing teeth or loose dentures can affect every part of your life – from the food you eat to the confidence you feel when you smile. Full mouth dental implants replace an entire arch, or both arches, with a fixed set of teeth anchored securely to implants in your jaw. No adhesive, no slipping, no removing your teeth at night. At Atidi NRI Care, our full mouth dental implants in Hyderabad are planned by specialist prosthodontists and implantologists who restore function, comfort and appearance together.',
      },
      overview: {
        heading: 'What Are Full Mouth Dental Implants?',
        content:
          'Full mouth dental implants, also called full mouth rehabilitation with implants, use a strategic number of implants – usually four to eight per jaw – to support a full arch of fixed teeth. Depending on your bone and budget, the teeth may be a fixed acrylic bridge, a hybrid prosthesis, or individual zirconia or porcelain crowns. The result is a stable, natural-looking smile that you care for much like natural teeth.',
      },
      benefits: {
        eyebrow: 'Who It Helps',
        heading: 'Who Needs Full Mouth Implants?',
        items: [
          {
            title: 'Most or all teeth missing',
            description: 'People who have lost most or all of their teeth in one or both jaws.',
          },
          {
            title: 'Loose or uncomfortable dentures',
            description: 'Denture wearers frustrated with loose, uncomfortable or ill-fitting dentures.',
          },
          {
            title: 'Severe gum disease',
            description: 'Patients with severe gum disease where remaining teeth cannot be saved.',
          },
          {
            title: 'Multiple failing or worn teeth',
            description: 'People with multiple broken, decayed or worn-down teeth affecting chewing.',
          },
          {
            title: 'Long-term fixed solution',
            description: 'Those who want a long-term fixed solution rather than repeated repairs.',
          },
        ],
      },
      midCta: {
        heading: 'Tired of loose dentures?',
        subheading: 'Ask our specialists whether full mouth implants are right for you – call +91 90309 91859.',
        button: {
          label: 'Call +91 90309 91859',
          link: 'tel:+919030991859',
        },
      },
      optionsSection: {
        eyebrow: 'Customised Prosthetic Choices',
        heading: 'Treatment Options for Full Mouth Implants',
        items: [
          {
            title: 'All-on-4 and All-on-6 fixed bridges',
            description:
              'A full arch of teeth fixed on four or six implants. This is often the fastest option and may avoid bone grafting. See our dedicated All-on-4 page for details.',
          },
          {
            title: 'Implant-supported fixed crowns and bridges',
            description:
              'Eight or more implants per jaw supporting individual crowns or segmented bridges. This gives the most natural look and feel and is ideal when bone volume is good.',
          },
          {
            title: 'Implant-supported overdentures',
            description:
              'A removable denture that clips firmly onto two to four implants. A cost-effective upgrade for denture wearers who want stability without a full fixed bridge.',
          },
        ],
      },
      pricing: {
        eyebrow: 'Transparent Pricing',
        heading: 'Full Mouth Dental Implants Cost in Hyderabad',
        intro:
          'Full mouth implant cost depends on the number of implants, implant brand, need for bone grafting, and the type and material of the final teeth. You will receive an itemised plan after your CBCT scan.',
        rows: [
          { treatment: 'Implant-supported overdenture (per jaw)', indiaCost: '₹80,000 – ₹1,80,000' },
          { treatment: 'All-on-4 / All-on-6 fixed teeth (per jaw)', indiaCost: '₹2,00,000 – ₹4,50,000' },
          { treatment: 'Full mouth fixed implants, both jaws', indiaCost: '₹4,50,000 – ₹10,00,000' },
          { treatment: 'Bone grafting or sinus lift', indiaCost: 'Priced separately if required' },
        ],
        disclaimer:
          'For NRI patients, the total cost of full mouth implants in Hyderabad – including travel – is often significantly lower than treatment abroad, with the same premium implant systems.',
      },
      steps: {
        heading: 'The Full Mouth Implant Journey',
        items: [
          {
            title: 'Comprehensive consultation',
            description: 'Medical history, oral examination, photographs and 3D CBCT scan.',
          },
          {
            title: 'Digital planning',
            description: 'Implant positions, bite and smile design are planned virtually before surgery.',
          },
          {
            title: 'Extractions and implant placement',
            description: 'Failing teeth are removed and implants placed, often in the same session.',
          },
          {
            title: 'Temporary fixed teeth',
            description: 'In many cases a temporary fixed bridge is fitted within 24–72 hours.',
          },
          {
            title: 'Healing',
            description: '3 to 6 months for implants to integrate with the bone.',
          },
          {
            title: 'Final teeth',
            description: 'The permanent bridge or crowns are fabricated and fitted, with bite adjustments for comfort.',
          },
        ],
      },
      nriSection: {
        eyebrow: 'NRI Care',
        heading: 'Planning Full Mouth Implants as an NRI',
        content:
          'Full mouth treatment is a significant decision, and we make it easy to plan from abroad. Send us your OPG or CBCT scan and photographs; our prosthodontist will prepare a provisional plan, explain the number of visits and give a cost range. Most patients complete treatment in two visits – the first for surgery and temporary teeth (around 7–10 days in Hyderabad), and the second for the final teeth (around 7–10 days). We coordinate with you on dates, local stay guidance and post-operative video check-ins.',
      },
      whyChoose: {
        heading: 'Why Choose Atidi NRI Care?',
        items: [
          { title: 'Specialist prosthodontists and implantologists working as one team.' },
          { title: 'CBCT and digital smile design for predictable function and aesthetics.' },
          { title: 'Immediate temporary teeth for most full-arch cases – you do not leave without teeth.' },
          { title: 'Premium implant brands with documented warranty.' },
          { title: 'Clear, written cost plans and staged payment options.' },
        ],
      },
      faqs: [
        {
          q: 'How many implants are needed for a full mouth?',
          a: 'Usually four to eight implants per jaw, depending on bone quality and the type of prosthesis. Your CBCT scan determines the exact number.',
        },
        {
          q: 'Will I be without teeth during treatment?',
          a: 'In most cases, no. We fit temporary fixed or removable teeth so you can smile and eat soft foods while the implants heal.',
        },
        {
          q: 'Is full mouth implant surgery done under general anaesthesia?',
          a: 'Most cases are done under local anaesthesia with optional conscious sedation for comfort. Your specialist will advise what is best for you.',
        },
        {
          q: 'How long do full mouth implants last?',
          a: 'With good hygiene and regular reviews, implants can last for decades. The prosthetic teeth may need maintenance or replacement over time.',
        },
      ],
      closing: {
        heading: 'Start Your Full Mouth Transformation',
        subheading:
          'Eat, speak and smile with complete confidence again. Book a full mouth assessment with our specialist team and receive a personalised plan, timeline and cost.',
        button: {
          label: 'Book Your Full Mouth Implant Consultation',
          link: '/consultation?type=estimate',
        },
        whatsappLabel: 'WhatsApp +91 90309 91859',
      },
    },
  },

  'all-on-4-dental-implants-hyderabad': {
    slug: 'all-on-4-dental-implants-hyderabad',
    aliases: ['all-on-4', 'all-on-4-dental-implants-hyderabad'],
    seo: {
      title: 'All on 4 Dental Implants Cost in Hyderabad | Atidi NRI Care',
      description:
        'All-on-4 dental implants in Hyderabad – a full arch of fixed teeth on four implants, often in 72 hours. Transparent cost and NRI-friendly plans.',
      keywords:
        'all on 4 dental implants cost in hyderabad, all on 4 dental implants hyderabad, all on 6 implants hyderabad, teeth in a day hyderabad, fixed teeth in 72 hours',
      canonical: '/all-on-4-dental-implants-hyderabad',
    },
    data: {
      hero: {
        eyebrow: 'All-on-4 Dental Implants · Hyderabad',
        headline: 'All-on-4 Dental Implants in Hyderabad – Full Arch of Fixed Teeth on Just Four Implants',
        subheadline:
          'A full arch of fixed teeth on four strategically angled implants, often in 72 hours — with 3D CBCT planning, transparent pricing, and NRI-friendly timelines.',
        ctaPrimary: {
          label: 'Get Your All-on-4 Cost Estimate',
          link: '/consultation?type=estimate',
        },
        ctaSecondary: {
          label: 'Book a Free CBCT Review',
          link: '/consultation?type=cbct',
        },
      },
      intro: {
        eyebrow: 'Teeth in 72 Hours',
        heading: 'A fixed, natural-looking arch on just four implants.',
        content:
          'All-on-4 is one of the most effective ways to replace a full arch of missing or failing teeth with a fixed, natural-looking smile. Instead of placing an implant for every missing tooth, the All-on-4 technique uses just four strategically angled implants to support a complete bridge of 10–12 teeth. In many cases, patients walk out with fixed temporary teeth within 72 hours of surgery. At Atidi NRI Care, our All-on-4 dental implants in Hyderabad are planned with 3D CBCT scans and performed by experienced implant specialists.',
      },
      overview: {
        heading: 'How All-on-4 Works',
        content:
          'Two implants are placed straight in the front of the jaw, and two are placed at an angle towards the back. The angled implants use the strongest available bone and avoid the sinus in the upper jaw and the nerve in the lower jaw. This design often eliminates the need for bone grafting, even in patients who have lost bone after years of missing teeth or denture use. Once the implants are in, a fixed bridge is screwed onto them – it does not come out and does not cover the palate.',
      },
      benefits: {
        eyebrow: 'Key Advantages',
        heading: 'Benefits of All-on-4 Dental Implants',
        items: [
          {
            title: 'Fixed teeth in 72 hours',
            description: 'Fixed teeth, often within 72 hours of implant surgery.',
          },
          {
            title: 'Only four implants per jaw',
            description:
              'Making treatment faster and more affordable than placing individual implants for every tooth.',
          },
          {
            title: 'Bone grafting usually avoided',
            description: 'Angled implant placement makes use of the strongest available jawbone.',
          },
          {
            title: 'No palate coverage',
            description: 'Taste food fully and speak naturally without bulky denture plates.',
          },
          {
            title: 'Strong, reliable bite',
            description: 'Enjoy a wide range of your favourite foods again with confidence.',
          },
          {
            title: 'Ideal for denture wearers',
            description: 'Designed for denture wearers and patients with multiple failing teeth.',
          },
        ],
      },
      midCta: {
        heading: 'Find out in one visit if you qualify for All-on-4.',
        subheading: 'Call +91 90309 91859 or WhatsApp your OPG to +91 90309 91859.',
        button: {
          label: 'Call +91 90309 91859',
          link: 'tel:+919030991859',
        },
      },
      pricing: {
        eyebrow: 'Transparent Pricing',
        heading: 'All on 4 Dental Implants Cost in Hyderabad',
        intro:
          'The All-on-4 dental implants cost in Hyderabad varies with the implant system, the bridge material and whether extractions are required. Here is an indicative guide; your exact quote is shared after your CBCT scan.',
        rows: [
          { treatment: 'All-on-4 with fixed acrylic bridge (per jaw)', indiaCost: '₹2,00,000 – ₹3,00,000' },
          {
            treatment: 'All-on-4 with premium hybrid / PMMA bridge (per jaw)',
            indiaCost: '₹2,75,000 – ₹3,75,000',
          },
          { treatment: 'All-on-4 with zirconia bridge (per jaw)', indiaCost: '₹3,50,000 – ₹5,00,000' },
          { treatment: 'All-on-6 (per jaw)', indiaCost: '₹2,75,000 – ₹5,50,000' },
          { treatment: 'Both jaws (combined package)', indiaCost: 'Ask for a combined package' },
        ],
        disclaimer:
          'Your quote includes consultation, CBCT scan, implants, abutments, temporary bridge and the final bridge. Extractions, if needed, are listed clearly in your plan.',
      },
      steps: {
        heading: 'The All-on-4 Treatment Timeline',
        items: [
          { title: 'Day 1', description: 'Consultation, CBCT scan and digital planning.' },
          {
            title: 'Day 2 or 3',
            description:
              'Extractions (if needed) and placement of four implants under local anaesthesia, with sedation available.',
          },
          { title: 'Within 72 hours', description: 'Fixed temporary bridge attached to the implants.' },
          {
            title: '3 to 6 months',
            description: 'Implants integrate with the bone while you use your temporary teeth.',
          },
          {
            title: 'Final visit',
            description: 'Permanent bridge fabricated and fitted, with bite fine-tuning.',
          },
        ],
      },
      nriSection: {
        eyebrow: 'NRI Care',
        heading: 'All-on-4 for NRI Patients',
        content:
          'All-on-4 is particularly well suited to NRIs because the first stage – from scan to fixed temporary teeth – can be completed in about 7 to 10 days in Hyderabad. You then return home with fixed teeth and come back after 3 to 6 months for the final bridge, which takes another 5 to 7 days. We provide video check-ins during the healing period and coordinate dates with your travel plans.',
      },
      candidateSection: {
        eyebrow: 'Comparison',
        heading: 'All-on-4 vs All-on-6: Which Is Right for You?',
        content:
          'All-on-4 uses four implants and suits most patients, especially when bone is limited. All-on-6 uses six implants, which spreads chewing forces across more support and can be preferred in the upper jaw or where bone volume is good. Our implantologist will recommend the right option after reviewing your CBCT scan, bite and expectations.',
      },
      whyChoose: {
        heading: 'Why Choose Atidi NRI Care for All-on-4?',
        items: [
          { title: 'Specialist implantologists experienced in angled implant placement.' },
          { title: 'CBCT-based digital planning for safe, precise surgery.' },
          { title: 'In-house coordination with the dental lab for fast temporary bridges.' },
          { title: 'Internationally recognised implant systems with warranty.' },
          { title: 'Clear written estimates and staged payments.' },
        ],
      },
      faqs: [
        {
          q: 'Am I a candidate for All-on-4?',
          a: 'Most adults with missing or failing teeth in a full arch are candidates, including many who were told they lacked bone for implants. A CBCT scan confirms suitability.',
        },
        {
          q: 'Is the All-on-4 bridge removable?',
          a: 'No. It is fixed to the implants with screws. Only your dentist can remove it for professional cleaning or maintenance.',
        },
        {
          q: 'How do I clean All-on-4 teeth?',
          a: 'Brush twice daily and use a water flosser or interdental brushes under the bridge. Regular professional cleanings keep the implants healthy.',
        },
        {
          q: 'What can I eat after All-on-4 surgery?',
          a: 'A soft diet is recommended during the healing phase. Once the final bridge is fitted, you can enjoy a normal diet.',
        },
      ],
      closing: {
        heading: 'Get Your All-on-4 Treatment Plan',
        subheading:
          'Replace a full arch of teeth in days, not months. Book a consultation with our All-on-4 specialists and get a clear plan, timeline and cost estimate.',
        button: {
          label: 'Book Your All-on-4 Consultation',
          link: '/consultation?type=estimate',
        },
        whatsappLabel: 'WhatsApp +91 90309 91859',
      },
    },
  },

  'root-canal-treatment-hyderabad': {
    slug: 'root-canal-treatment-hyderabad',
    aliases: ['root-canal', 'root-canal-treatment', 'root-canal-treatment-hyderabad'],
    seo: {
      title: 'Root Canal Treatment in Hyderabad | Painless RCT | Atidi',
      description:
        'Painless, single-sitting root canal treatment in Hyderabad by specialist endodontists. Rotary instruments, digital X-rays and clear RCT cost. Book today.',
      keywords:
        'root canal treatment in hyderabad, root canal treatment cost in hyderabad, painless root canal hyderabad, single sitting root canal hyderabad, best endodontist hyderabad',
      canonical: '/root-canal-treatment-hyderabad',
    },
    data: {
      hero: {
        eyebrow: 'Endodontics · Hyderabad',
        headline: 'Painless Root Canal Treatment in Hyderabad – Save Your Natural Tooth',
        subheadline:
          'Painless, single-sitting root canal treatment by specialist MDS endodontists using rotary instruments, apex locators, and digital X-rays — with clear RCT cost.',
        ctaPrimary: {
          label: 'Book a Same-Day Toothache Appointment',
          link: '/consultation?type=toothache',
        },
        ctaSecondary: {
          label: 'Call Now for RCT Cost',
          link: 'tel:+919030991859',
        },
      },
      intro: {
        eyebrow: 'Save Your Natural Tooth',
        heading: 'Fast relief from toothache and infection.',
        content:
          'A severe toothache, sensitivity that lingers after hot or cold drinks, swelling in the gums or a tooth that has darkened – these are common signs that the nerve inside your tooth is infected or inflamed. Root canal treatment removes the infection, relieves pain and lets you keep your natural tooth. At Atidi NRI Care, root canal treatment in Hyderabad is performed by specialist endodontists using rotary instruments, apex locators and digital X-rays, so the procedure is precise, comfortable and often completed in a single sitting.',
      },
      overview: {
        heading: 'What Is Root Canal Treatment?',
        content:
          'Inside every tooth is a soft tissue called the pulp, which contains nerves and blood vessels. When deep decay, a crack or trauma allows bacteria to reach the pulp, it becomes infected. Root canal treatment (RCT) carefully cleans out the infected pulp, disinfects and shapes the canals, and seals them to prevent re-infection. A crown is usually placed afterwards to protect the tooth and restore full chewing strength.',
      },
      benefits: {
        eyebrow: 'Warning Signs',
        heading: 'Signs You May Need a Root Canal',
        items: [
          {
            title: 'Persistent or throbbing toothache',
            description: 'Especially noticeable at night or when lying down.',
          },
          {
            title: 'Lingering sensitivity',
            description: 'Sensitivity to hot or cold that lingers after the source is removed.',
          },
          {
            title: 'Pain when biting or chewing',
            description: 'Tenderness or sharp pain when putting pressure on the tooth.',
          },
          {
            title: 'Gum swelling or bump',
            description: 'Swelling or a pimple-like bump on the gums near a tooth.',
          },
          {
            title: 'Tooth darkening',
            description: 'Darkening or discolouration of a single tooth.',
          },
          {
            title: 'Deep cavity or crack',
            description: 'A deep cavity or a cracked tooth visible on an X-ray.',
          },
        ],
      },
      midCta: {
        heading: 'In pain right now?',
        subheading: 'Call +91 90309 91859 for a same-day appointment with our endodontist.',
        button: {
          label: 'Call +91 90309 91859',
          link: 'tel:+919030991859',
        },
      },
      calloutSection: {
        eyebrow: 'Gentle Modern Care',
        heading: 'Is Root Canal Treatment Painful?',
        content:
          'Modern root canal treatment is no more uncomfortable than getting a filling. We use effective local anaesthesia and gentle rotary techniques. Most patients are surprised that the treatment actually relieves the pain they came in with. Mild tenderness for a day or two afterwards is normal and easily managed.',
      },
      pricing: {
        eyebrow: 'Transparent Pricing',
        heading: 'Root Canal Treatment Cost in Hyderabad',
        intro:
          'The cost of root canal treatment in Hyderabad depends on which tooth is treated (front teeth have fewer canals than molars), the complexity of the case and whether a crown is added. Here is an indicative guide:',
        rows: [
          { treatment: 'Front tooth RCT', indiaCost: '₹3,000 – ₹5,000' },
          { treatment: 'Premolar RCT', indiaCost: '₹4,000 – ₹6,000' },
          { treatment: 'Molar RCT', indiaCost: '₹5,000 – ₹8,000' },
          { treatment: 'Re-root canal treatment (failed RCT)', indiaCost: '₹7,000 – ₹12,000' },
          {
            treatment: 'Crown after RCT (metal-ceramic, zirconia, E-max)',
            indiaCost: '₹4,000 – ₹20,000',
          },
        ],
        disclaimer:
          'You receive an exact quote after examination and X-ray. There are no hidden charges for X-rays taken during treatment.',
      },
      steps: {
        heading: 'The Root Canal Procedure at Atidi NRI Care',
        items: [
          {
            title: 'Diagnosis',
            description: 'Clinical examination and digital X-ray to assess the infection and canal anatomy.',
          },
          {
            title: 'Anaesthesia',
            description: 'The tooth and surrounding area are numbed for complete comfort.',
          },
          {
            title: 'Cleaning and shaping',
            description:
              'Infected pulp is removed and canals are cleaned with rotary files and disinfecting solutions.',
          },
          {
            title: 'Filling and sealing',
            description: 'Canals are filled with biocompatible material and sealed.',
          },
          {
            title: 'Restoration',
            description: 'A core build-up and crown protect the tooth for the long term.',
          },
        ],
      },
      nriSection: {
        eyebrow: 'Single Visit Option',
        heading: 'Single-Sitting Root Canal Treatment',
        content:
          'In many cases, especially where there is no major abscess, we can complete the root canal in a single appointment of 60 to 90 minutes. This is ideal for busy professionals and NRI patients with limited time in Hyderabad. Where infection is severe, the treatment may be split into two visits to allow the canals to be disinfected properly – your endodontist will explain what is best for your tooth.',
      },
      candidateSection: {
        eyebrow: 'NRI Care',
        heading: 'Root Canal Treatment for NRIs',
        content:
          'Many NRIs choose to complete pending root canals and crowns during a trip home. A typical RCT plus crown can be finished in 3 to 5 days, including crown fabrication. Share your recent X-ray with us before you travel and we will tell you how many teeth need treatment and how long it will take.',
      },
      whyChoose: {
        heading: 'Why Choose Atidi NRI Care?',
        items: [
          { title: 'Treatment by MDS endodontists, not general practitioners.' },
          { title: 'Rotary endodontics and apex locators for accurate, efficient cleaning.' },
          { title: 'Digital X-rays with lower radiation and instant results.' },
          { title: 'Same-day appointments for dental pain.' },
          { title: 'Re-treatment of failed root canals done elsewhere.' },
        ],
      },
      faqs: [
        {
          q: 'How long does a root canal take?',
          a: 'A single-sitting root canal usually takes 60 to 90 minutes. Complex molars or infected teeth may need two visits.',
        },
        {
          q: 'Do I need a crown after a root canal?',
          a: 'Back teeth almost always need a crown because they take heavy chewing forces. Front teeth may only need a filling in some cases.',
        },
        {
          q: 'What happens if I avoid a root canal?',
          a: 'The infection can spread, cause an abscess and eventually lead to tooth loss, which then needs an implant or bridge.',
        },
        {
          q: 'How long does a root-canal-treated tooth last?',
          a: 'With a good crown and oral hygiene, a root-canal-treated tooth can last a lifetime.',
        },
      ],
      closing: {
        heading: 'Save Your Tooth – Book Today',
        subheading:
          'Do not let a toothache take over your day. Our endodontists offer same-day pain relief and precise root canal treatment that saves your natural tooth.',
        button: {
          label: 'Book Your Root Canal Consultation',
          link: '/consultation?type=toothache',
        },
        whatsappLabel: 'WhatsApp +91 90309 91859',
      },
    },
  },
}

/**
 * Look up a rich Hyderabad landing page config from any canonical or legacy treatment slug.
 */
export function getTreatmentLandingBySlug(slug: string): TreatmentLandingConfig | null {
  if (!slug) return null
  const normalized = slug.toLowerCase().trim()
  if (TREATMENT_LANDINGS[normalized]) return TREATMENT_LANDINGS[normalized]
  for (const cfg of Object.values(TREATMENT_LANDINGS)) {
    if (cfg.aliases.includes(normalized)) return cfg
  }
  return null
}

/**
 * Returns the clean SEO URL for a treatment slug if it has a dedicated landing design,
 * otherwise falls back to `/treatments/${slug}`.
 */
export function getTreatmentHref(slug: string): string {
  const cfg = getTreatmentLandingBySlug(slug)
  return cfg ? `/${cfg.slug}` : `/treatments/${slug}`
}

/**
 * Merge live CMS fields from Admin -> Treatments (landingPage group, procedure steps, FAQs)
 * into the landing design so every section is editable from CMS Admin -> Treatments.
 */
export function mergeTreatmentWithLanding(treatment: any, landing: TreatmentLandingConfig) {
  const base = landing.data
  if (!treatment) return base

  const lp = treatment.landingPage || {}

  const cmsSteps =
    Array.isArray(treatment.procedure) && treatment.procedure.length > 0
      ? treatment.procedure.map((p: any) => ({
          title: p.title,
          description: p.description || '',
        }))
      : base.steps.items

  const cmsFaqs =
    Array.isArray(treatment.faqs) && treatment.faqs.length > 0
      ? treatment.faqs
          .map((f: any) => ({
            q: f.question || f.q,
            a: f.answer || f.a,
          }))
          .filter((f: any) => f.q && f.a)
      : base.faqs

  const hasCallout = Boolean(lp.calloutHeading || lp.calloutContent || base.calloutSection)
  const hasOptions = Boolean(
    (Array.isArray(lp.optionsItems) && lp.optionsItems.length > 0) || base.optionsSection,
  )
  const hasCandidate = Boolean(lp.candidateHeading || lp.candidateContent || base.candidateSection)

  return {
    hero: {
      eyebrow: lp.heroEyebrow || base.hero.eyebrow,
      headline: lp.heroHeadline || base.hero.headline,
      subheadline: lp.heroSubheadline || base.hero.subheadline,
      ctaPrimary: {
        label: lp.heroPrimaryCtaLabel || base.hero.ctaPrimary.label,
        link: lp.heroPrimaryCtaLink || base.hero.ctaPrimary.link,
      },
      ctaSecondary: {
        label: lp.heroSecondaryCtaLabel || base.hero.ctaSecondary.label,
        link: lp.heroSecondaryCtaLink || base.hero.ctaSecondary.link,
      },
    },
    intro: {
      eyebrow: lp.introEyebrow || base.intro.eyebrow,
      heading: lp.introHeading || base.intro.heading,
      content: lp.introContent || base.intro.content,
    },
    overview: {
      heading: lp.overviewHeading || base.overview.heading,
      content: lp.overviewContent || base.overview.content,
    },
    benefits: {
      eyebrow: lp.benefitsEyebrow || base.benefits.eyebrow,
      heading: lp.benefitsHeading || base.benefits.heading,
      items:
        Array.isArray(lp.benefitsItems) && lp.benefitsItems.length > 0
          ? lp.benefitsItems
          : base.benefits.items,
    },
    midCta: {
      heading: lp.midCtaHeading || base.midCta.heading,
      subheading: lp.midCtaSubheading || base.midCta.subheading,
      button: {
        label: lp.midCtaButtonLabel || base.midCta.button.label,
        link: lp.midCtaButtonLink || base.midCta.button.link,
      },
    },
    ...(hasCallout
      ? {
          calloutSection: {
            eyebrow: lp.calloutEyebrow || base.calloutSection?.eyebrow || '',
            heading: lp.calloutHeading || base.calloutSection?.heading || '',
            content: lp.calloutContent || base.calloutSection?.content || '',
          },
        }
      : {}),
    ...(hasOptions
      ? {
          optionsSection: {
            eyebrow: lp.optionsEyebrow || base.optionsSection?.eyebrow || '',
            heading: lp.optionsHeading || base.optionsSection?.heading || '',
            items:
              Array.isArray(lp.optionsItems) && lp.optionsItems.length > 0
                ? lp.optionsItems
                : base.optionsSection?.items || [],
          },
        }
      : {}),
    pricing: {
      eyebrow: lp.pricingEyebrow || base.pricing.eyebrow,
      heading: lp.pricingHeading || base.pricing.heading,
      intro: lp.pricingIntro || base.pricing.intro,
      rows:
        Array.isArray(lp.pricingRows) && lp.pricingRows.length > 0
          ? lp.pricingRows
          : base.pricing.rows,
      disclaimer: lp.pricingDisclaimer || base.pricing.disclaimer,
    },
    steps: {
      heading: lp.stepsHeading || base.steps.heading,
      items: cmsSteps,
    },
    nriSection: {
      eyebrow: lp.nriEyebrow || base.nriSection.eyebrow,
      heading: lp.nriHeading || base.nriSection.heading,
      content: lp.nriContent || base.nriSection.content,
    },
    ...(hasCandidate
      ? {
          candidateSection: {
            eyebrow: lp.candidateEyebrow || base.candidateSection?.eyebrow || '',
            heading: lp.candidateHeading || base.candidateSection?.heading || '',
            content: lp.candidateContent || base.candidateSection?.content || '',
          },
        }
      : {}),
    whyChoose: {
      heading: lp.whyChooseHeading || base.whyChoose.heading,
      items:
        Array.isArray(lp.whyChooseItems) && lp.whyChooseItems.length > 0
          ? lp.whyChooseItems
          : base.whyChoose.items,
    },
    faqs: cmsFaqs.length > 0 ? cmsFaqs : base.faqs,
    closing: {
      heading: lp.closingHeading || base.closing.heading,
      subheading: lp.closingSubheading || base.closing.subheading,
      button: {
        label: lp.closingButtonLabel || base.closing.button.label,
        link: lp.closingButtonLink || base.closing.button.link,
      },
      whatsappLabel: lp.closingWhatsappLabel || base.closing.whatsappLabel,
    },
  }
}

export function buildTreatmentFaqSchema(faqs: Array<{ q: string; a: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  }
}

export function buildTreatmentLandingMetadata(treatment: any, landing: TreatmentLandingConfig) {
  const title = treatment?.meta?.title || landing.seo.title
  const description = treatment?.meta?.description || landing.seo.description
  const keywords = treatment?.meta?.keywords || landing.seo.keywords
  const ogTitle = treatment?.meta?.ogTitle || title
  const ogDescription = treatment?.meta?.ogDescription || description

  return {
    title,
    description,
    keywords,
    openGraph: {
      title: ogTitle,
      description: ogDescription,
    },
    alternates: {
      canonical: landing.seo.canonical,
    },
  }
}
