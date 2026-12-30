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
    aliases: ['full-mouth-dental-implants', 'full-mouth-dental-implants-hyderabad'],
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

  'clear-aligners-hyderabad': {
    slug: 'clear-aligners-hyderabad',
    aliases: ['invisalign-aligners', 'clear-aligners', 'clear-aligners-hyderabad'],
    seo: {
      title: 'Clear Aligners in Hyderabad | Invisalign Cost | Atidi',
      description:
        'Straighten teeth invisibly with clear aligners and Invisalign in Hyderabad. Orthodontist-planned, 3D scan preview, remote monitoring for NRIs. See cost.',
      keywords:
        'clear aligners in hyderabad, invisalign cost in hyderabad, invisible braces hyderabad, clear aligners cost hyderabad, invisalign provider hyderabad',
      canonical: '/clear-aligners-hyderabad',
    },
    data: {
      hero: {
        eyebrow: 'Clear Aligners & Invisalign · Hyderabad',
        headline: 'Clear Aligners & Invisalign in Hyderabad – Straighter Teeth, Invisibly',
        subheadline:
          'Orthodontist-planned clear aligners and Invisalign in Hyderabad with 3D smile scan preview, remote monitoring for NRIs, and transparent pricing.',
        ctaPrimary: {
          label: 'Book a 3D Smile Scan',
          link: '/consultation?type=aligners',
        },
        ctaSecondary: {
          label: 'See Your New Smile Before You Start',
          link: '/consultation?type=smile-preview',
        },
      },
      intro: {
        eyebrow: 'Invisible Orthodontics',
        heading: 'Straighter teeth without metal brackets and wires.',
        content:
          'Want straighter teeth without metal brackets and wires? Clear aligners are custom-made, transparent trays that gradually move your teeth into the right position. They are nearly invisible, removable for eating and brushing, and far more comfortable than traditional braces. At Atidi NRI Care, clear aligners in Hyderabad are planned by a specialist orthodontist using 3D intraoral scanning, so you can preview your final smile before treatment even begins.',
      },
      overview: {
        heading: 'How Clear Aligners Work',
        content:
          'After a digital 3D scan of your teeth, your orthodontist plans every tooth movement on software. A series of aligners is then manufactured, each slightly different from the last. You wear each set for about 7 to 14 days, for 20 to 22 hours a day, and your teeth move a small, controlled amount with every change. Small tooth-coloured attachments may be bonded to some teeth to help the aligners grip and guide movement precisely.',
      },
      benefits: {
        eyebrow: 'Conditions Treated',
        heading: 'What Can Clear Aligners Treat?',
        items: [
          { title: 'Crowded teeth', description: 'Gently creates space and aligns overlapping teeth.' },
          { title: 'Gaps and spacing between teeth', description: 'Closes unwanted spaces for an even smile.' },
          {
            title: 'Overbite and underbite (mild to moderate)',
            description: 'Improves jaw alignment and bite balance.',
          },
          { title: 'Crossbite', description: 'Corrects upper and lower teeth that do not meet evenly.' },
          { title: 'Open bite', description: 'Helps front teeth come together properly when biting.' },
          {
            title: 'Relapse after previous braces treatment',
            description: 'Re-aligns teeth that have shifted after earlier orthodontic care.',
          },
        ],
      },
      midCta: {
        heading: 'Curious what your teeth would look like straight?',
        subheading: 'Book a 3D scan and see a digital preview – call +91 90309 91859.',
        button: {
          label: 'Call +91 90309 91859',
          link: 'tel:+919030991859',
        },
      },
      optionsSection: {
        eyebrow: 'Key Advantages',
        heading: 'Benefits of Clear Aligners',
        items: [
          {
            title: 'Virtually invisible',
            description: 'Most people will not notice you are wearing them.',
          },
          {
            title: 'Removable',
            description: 'Eat what you like and brush and floss normally.',
          },
          {
            title: 'Comfortable',
            description: 'Smooth plastic with no wires or brackets to irritate cheeks.',
          },
          {
            title: 'Fewer clinic visits',
            description: 'Ideal for working professionals and NRIs.',
          },
          {
            title: 'Predictable',
            description: 'See your planned result on screen before starting.',
          },
        ],
      },
      calloutSection: {
        eyebrow: 'Comparison',
        heading: 'Clear Aligners vs Braces',
        content:
          'Braces remain an excellent option for complex corrections and are usually more affordable. Clear aligners are ideal for adults and teens who want a discreet, comfortable option and can commit to wearing them for most of the day. Our orthodontist will tell you honestly which option suits your case better – visit our braces page to compare.',
      },
      pricing: {
        eyebrow: 'Transparent Pricing',
        heading: 'Invisalign Cost in Hyderabad and Clear Aligner Pricing',
        intro:
          'The cost of clear aligners in Hyderabad depends on the brand, the complexity of your case and the number of aligners needed. We offer both Invisalign and other leading aligner brands so you can choose what fits your goals and budget.',
        rows: [
          {
            treatment: 'Clear aligners – mild cases (minor crowding or spacing)',
            indiaCost: '₹60,000 – ₹1,20,000',
          },
          {
            treatment: 'Clear aligners – moderate to complex cases',
            indiaCost: '₹1,20,000 – ₹2,50,000',
          },
          { treatment: 'Invisalign – Express / Lite', indiaCost: '₹1,50,000 – ₹2,50,000' },
          { treatment: 'Invisalign – Comprehensive', indiaCost: '₹2,50,000 – ₹4,00,000' },
          {
            treatment: 'Retainers after treatment',
            indiaCost: 'Included or priced separately – confirmed in plan',
          },
        ],
        disclaimer:
          'Your quote includes the 3D scan, treatment planning, all aligners, attachments and orthodontist reviews. EMI options are available.',
      },
      steps: {
        heading: 'Your Clear Aligner Journey',
        items: [
          {
            title: 'Consultation',
            description: 'Orthodontic examination, photographs and X-rays.',
          },
          {
            title: '3D scan',
            description: 'A quick, comfortable intraoral scan – no messy impressions.',
          },
          {
            title: 'Digital plan',
            description: 'You see a simulation of every stage and your final smile.',
          },
          {
            title: 'Aligner fitting',
            description: 'Attachments are placed and your first aligners fitted.',
          },
          {
            title: 'Progress reviews',
            description: 'Every 6 to 10 weeks, in person or via remote monitoring.',
          },
          {
            title: 'Retention',
            description: 'Retainers keep your new smile stable after treatment.',
          },
        ],
      },
      nriSection: {
        eyebrow: 'NRI Care',
        heading: 'Clear Aligners for NRIs',
        content:
          'Clear aligners are one of the most NRI-friendly treatments we offer. After the initial scan and fitting in Hyderabad, you can receive multiple sets of aligners to take home and continue treatment abroad. Progress is tracked through photo or app-based remote monitoring, and refinements can be planned during your next visit. Many NRI patients start treatment during a two-week trip home.',
      },
      candidateSection: {
        eyebrow: 'Daily Care Guide',
        heading: 'Caring for Your Aligners',
        content:
          'Good aligner habits make the difference between an average result and an excellent one. Wear your aligners for at least 20 to 22 hours every day and only remove them to eat, drink anything other than water, and clean your teeth. Rinse the aligners whenever you take them out, clean them gently with a soft brush and cool water, and store them in their case – most lost aligners are wrapped in a napkin and thrown away by mistake. Avoid hot water, which can warp the plastic. Switch to each new set exactly on schedule, and contact us if a set feels loose or does not fit properly.',
      },
      whyChoose: {
        heading: 'Why Choose Atidi NRI Care?',
        items: [
          { title: 'Treatment planned and supervised by a specialist orthodontist (MDS).' },
          { title: 'Certified Invisalign and clear aligner providers.' },
          { title: '3D intraoral scanning for accurate, comfortable records.' },
          { title: 'Remote monitoring for patients who travel or live abroad.' },
          { title: 'Transparent pricing and EMI options.' },
        ],
      },
      faqs: [
        {
          q: 'How long does clear aligner treatment take?',
          a: 'Mild cases may take 4 to 8 months; most comprehensive cases take 12 to 18 months. Your digital plan shows the expected duration.',
        },
        {
          q: 'Do clear aligners hurt?',
          a: 'You may feel mild pressure for a day or two when you switch to a new set. This is a sign the aligners are working and settles quickly.',
        },
        {
          q: 'Can I eat with aligners on?',
          a: 'No. Remove aligners to eat or drink anything other than plain water, then brush before putting them back.',
        },
        {
          q: 'Are aligners suitable for teenagers?',
          a: 'Yes. Teen aligner options include compliance indicators, and our orthodontist will assess if your child is ready.',
        },
      ],
      closing: {
        heading: 'Start Your Invisible Smile Journey',
        subheading:
          'Get a straighter smile without anyone noticing you are in treatment. Book a 3D scan with our orthodontist and see your new smile first.',
        button: {
          label: 'Book Your Clear Aligner Consultation',
          link: '/consultation?type=aligners',
        },
        whatsappLabel: 'WhatsApp +91 90309 91859',
      },
    },
  },

  'braces-treatment-hyderabad': {
    slug: 'braces-treatment-hyderabad',
    aliases: ['orthodontics', 'braces', 'braces-treatment-hyderabad'],
    seo: {
      title: 'Braces Treatment in Hyderabad | Cost & Orthodontist | Atidi',
      description:
        'Braces treatment in Hyderabad by a specialist orthodontist – metal, ceramic, self-ligating and lingual braces. Clear braces cost, EMI options. Book now.',
      keywords:
        'braces treatment in hyderabad, braces cost in hyderabad, orthodontist in hyderabad, ceramic braces hyderabad, self ligating braces hyderabad, teeth straightening hyderabad',
      canonical: '/braces-treatment-hyderabad',
    },
    data: {
      hero: {
        eyebrow: 'Orthodontics & Braces · Hyderabad',
        headline: 'Braces Treatment in Hyderabad – Expert Orthodontist Care for Every Age',
        subheadline:
          'Specialist MDS orthodontist care in Hyderabad — metal, ceramic, self-ligating, and lingual braces with clear pricing and easy EMI options.',
        ctaPrimary: {
          label: 'Book an Orthodontist Consultation',
          link: '/consultation?type=braces',
        },
        ctaSecondary: {
          label: 'Ask About Braces Cost & EMI',
          link: '/consultation?type=estimate',
        },
      },
      intro: {
        eyebrow: 'Orthodontist-Led Care',
        heading: 'Healthier alignment and a confident smile for every age.',
        content:
          'Crooked, crowded or gapped teeth do more than affect appearance. They can make cleaning harder, increase the risk of decay and gum problems, and place uneven stress on your jaw. Braces treatment gently moves teeth into a healthier, more attractive position. At Atidi NRI Care, braces treatment in Hyderabad is led by a specialist orthodontist who designs a plan that fits your bite, your lifestyle and your budget – for children, teenagers and adults alike.',
      },
      overview: {
        heading: 'Braces for Children, Teens and Adults',
        content:
          'The Indian Orthodontic Society and international guidelines suggest a first orthodontic check-up around age 7, but it is never too late – a large share of our braces patients are adults.\nFor children, early (interceptive) treatment can guide jaw growth and make later treatment simpler. Teenagers benefit from treatment during growth spurts for efficient tooth movement. Adults can achieve excellent results too – we often combine braces with other treatments such as implants or veneers for a complete smile transformation.',
      },
      benefits: {
        eyebrow: 'When To Consider Braces',
        heading: 'When Should You Consider Braces?',
        items: [
          { title: 'Crowded or overlapping teeth', description: 'Creates space for easier brushing and a balanced smile.' },
          { title: 'Gaps between teeth', description: 'Closes uneven spacing for improved function and aesthetics.' },
          { title: 'Protruding front teeth (overjet)', description: 'Brings prominent upper teeth safely into alignment.' },
          {
            title: 'Deep bite, underbite, crossbite or open bite',
            description: 'Corrects bite imbalances that strain teeth and jaw joints.',
          },
          {
            title: 'Jaw discomfort or difficulty chewing',
            description: 'Reduces uneven biting stress across your jaw.',
          },
          {
            title: 'Teeth that have shifted after previous orthodontic treatment',
            description: 'Re-aligns orthodontic relapse efficiently.',
          },
        ],
      },
      midCta: {
        heading: 'Book an orthodontic assessment with our specialist.',
        subheading: 'Get a personalised braces plan, cost breakdown and EMI options – call +91 90309 91859.',
        button: {
          label: 'Call +91 90309 91859',
          link: 'tel:+919030991859',
        },
      },
      optionsSection: {
        eyebrow: 'Braces Options',
        heading: 'Types of Braces We Offer',
        items: [
          {
            title: 'Metal braces',
            description:
              'Traditional stainless-steel brackets and wires. The most affordable and effective option for all types of cases, now smaller and more comfortable than before.',
          },
          {
            title: 'Ceramic braces',
            description:
              'Tooth-coloured or clear brackets that blend with your teeth. A popular choice for adults and teens who want a discreet look.',
          },
          {
            title: 'Self-ligating braces',
            description:
              'Brackets with a built-in clip instead of elastic ties, which can mean less friction, fewer adjustments and easier cleaning. Available in metal and ceramic.',
          },
          {
            title: 'Lingual braces',
            description:
              'Braces bonded to the inside surface of the teeth, completely hidden from view. Suitable for selected cases.',
          },
          {
            title: 'Clear aligners',
            description:
              'For patients who prefer removable, invisible treatment. See our clear aligners page for details.',
          },
        ],
      },
      pricing: {
        eyebrow: 'Transparent Pricing',
        heading: 'Braces Cost in Hyderabad',
        intro:
          'The braces cost in Hyderabad depends on the type of braces, the complexity of your case and the treatment duration. Here is an indicative guide:',
        rows: [
          { treatment: 'Metal braces', indiaCost: '₹25,000 – ₹45,000' },
          { treatment: 'Ceramic braces', indiaCost: '₹40,000 – ₹70,000' },
          { treatment: 'Self-ligating metal braces', indiaCost: '₹50,000 – ₹80,000' },
          { treatment: 'Self-ligating ceramic braces', indiaCost: '₹65,000 – ₹1,00,000' },
          { treatment: 'Lingual braces', indiaCost: '₹1,50,000 – ₹3,00,000' },
        ],
        disclaimer:
          'Your quote includes the orthodontic consultation, records, braces, all adjustment visits and retainers (as specified in your plan). Easy EMI options are available.',
      },
      steps: {
        heading: 'The Braces Treatment Process',
        items: [
          {
            title: 'Consultation',
            description: 'Examination by the orthodontist, photographs and X-rays (OPG and cephalogram).',
          },
          {
            title: 'Treatment plan',
            description: 'A clear explanation of the problem, options, duration and cost.',
          },
          {
            title: 'Bonding the braces',
            description: 'Brackets are bonded to the teeth in a painless one-hour appointment.',
          },
          {
            title: 'Adjustments',
            description: 'Visits every 4 to 6 weeks to activate the wires and track progress.',
          },
          {
            title: 'Debonding',
            description: 'Braces are removed once teeth are in the planned position.',
          },
          {
            title: 'Retainers',
            description: 'Removable or fixed retainers keep your teeth stable long term.',
          },
        ],
      },
      nriSection: {
        eyebrow: 'NRI Families',
        heading: 'Braces for NRI Families',
        content:
          'If your family is based abroad and visits Hyderabad once or twice a year, braces may not be the most practical option because they need regular adjustments. In such cases, our orthodontist may recommend clear aligners or a hybrid plan. For children of NRI families who spend long holidays in India, we can begin treatment and coordinate with an orthodontist abroad for continuity.',
      },
      candidateSection: {
        eyebrow: 'Care Guide',
        heading: 'Eating and Cleaning With Braces',
        content:
          'Looking after your teeth during treatment protects your results. Brush after every meal with an orthodontic toothbrush, and use interdental brushes or a water flosser to clean around brackets and under wires. Avoid hard and sticky foods such as nuts, popcorn kernels, hard candy, chewing gum and toffee, which can break brackets and slow down treatment. Cut fruits like apples and guavas into small pieces instead of biting into them. If a bracket comes loose or a wire pokes your cheek, cover it with orthodontic wax and call us – we will fix it quickly so your treatment stays on track.',
      },
      whyChoose: {
        heading: 'Why Choose Atidi NRI Care as Your Orthodontist in Hyderabad?',
        items: [
          { title: 'A specialist orthodontist (MDS) plans and manages every case.' },
          { title: 'Full range of braces and aligners – we recommend what suits you, not what costs more.' },
          { title: 'Digital records and progress tracking.' },
          { title: 'Transparent fixed-fee pricing with EMI.' },
          { title: 'Flexible evening and weekend appointments for school and work schedules.' },
        ],
      },
      faqs: [
        {
          q: 'How long does braces treatment take?',
          a: 'Most cases take 12 to 24 months, depending on complexity and how consistently appointments and instructions are followed.',
        },
        {
          q: 'Do braces hurt?',
          a: 'Teeth may feel sore for a few days after placement and adjustments. This is mild and settles with soft foods and simple pain relief.',
        },
        {
          q: 'What is the right age for braces?',
          a: 'There is no upper age limit. Children are ideally assessed at 7, and most comprehensive treatment starts between 11 and 14, but adults of any age can be treated.',
        },
        {
          q: 'Do I need to wear retainers?',
          a: 'Yes. Retainers are essential to prevent teeth from moving back after braces are removed.',
        },
      ],
      closing: {
        heading: 'Book Your Braces Consultation',
        subheading:
          'A confident, healthy smile is closer than you think. Meet our orthodontist, understand your options and get a clear cost and timeline.',
        button: {
          label: 'Book Your Orthodontist Appointment',
          link: '/consultation?type=braces',
        },
        whatsappLabel: 'WhatsApp +91 90309 91859',
      },
    },
  },

  'smile-makeover-hyderabad': {
    slug: 'smile-makeover-hyderabad',
    aliases: ['full-mouth-makeover', 'smile-makeover', 'smile-makeover-hyderabad'],
    seo: {
      title: 'Smile Makeover in Hyderabad | Cosmetic Dentist | Atidi',
      description:
        'Transform your smile with a custom smile makeover in Hyderabad. Digital smile design, veneers, whitening and gum contouring by an expert cosmetic dentist.',
      keywords:
        'smile makeover in hyderabad, cosmetic dentist in hyderabad, smile makeover cost hyderabad, smile designing hyderabad, digital smile design hyderabad',
      canonical: '/smile-makeover-hyderabad',
    },
    data: {
      hero: {
        eyebrow: 'Cosmetic Dentistry & Smile Design · Hyderabad',
        headline:
          'Smile Makeover in Hyderabad – Designed Around Your Face, Delivered by Expert Cosmetic Dentists',
        subheadline:
          'Transform your smile with digital smile design, veneers, professional whitening, and gum contouring planned around your features.',
        ctaPrimary: {
          label: 'Book a Digital Smile Design Consultation',
          link: '/consultation?type=smile-makeover',
        },
        ctaSecondary: {
          label: 'Preview Your New Smile',
          link: '/consultation?type=smile-preview',
        },
      },
      intro: {
        eyebrow: 'Personalised Aesthetic Care',
        heading: 'See and approve your new smile before treatment begins.',
        content:
          'Your smile is one of the first things people notice. If stained, chipped, uneven, gapped or worn teeth make you hold back when you laugh or pose for photographs, a smile makeover can change that. A smile makeover combines one or more cosmetic and restorative treatments into a single plan designed for your face, your features and your personality. At Atidi NRI Care, our cosmetic dentists in Hyderabad use digital smile design so you can see and approve your new smile before any treatment begins.',
      },
      overview: {
        heading: 'What Is a Smile Makeover?',
        content:
          'A smile makeover is not a single procedure. It is a personalised plan that may include teeth whitening, veneers, crowns, gum contouring, tooth-coloured fillings, orthodontics or implants. We look at tooth shape, size, colour, alignment, gum line and how your smile fits your lips and face, then combine the right treatments to create a natural, balanced result.',
      },
      benefits: {
        eyebrow: 'Concerns We Fix',
        heading: 'Common Concerns a Smile Makeover Can Fix',
        items: [
          { title: 'Stained or yellow teeth', description: 'Brightens deep discolouration for a fresh, radiant look.' },
          { title: 'Chipped, cracked or worn teeth', description: 'Restores smooth edges and natural tooth proportions.' },
          { title: 'Gaps between teeth', description: 'Closes spaces evenly without looking bulky.' },
          { title: 'Uneven, crooked or mismatched teeth', description: 'Creates harmony across your entire smile line.' },
          { title: 'A gummy smile or uneven gum line', description: 'Balances gum symmetry with gentle laser contouring.' },
          { title: 'Old, discoloured fillings or crowns', description: 'Replaces dated work with seamless, natural ceramics.' },
          { title: 'Missing teeth', description: 'Fills spaces permanently with implants or bridges.' },
        ],
      },
      midCta: {
        heading: 'See your new smile before you commit.',
        subheading: 'Book a digital smile design session – call +91 90309 91859.',
        button: {
          label: 'Call +91 90309 91859',
          link: 'tel:+919030991859',
        },
      },
      optionsSection: {
        eyebrow: 'Included Procedures',
        heading: 'Treatments Included in a Smile Makeover',
        items: [
          {
            title: 'Porcelain or composite veneers',
            description: 'Reshape and brighten front teeth.',
          },
          {
            title: 'Professional teeth whitening',
            description: 'Lift years of stains in one session.',
          },
          {
            title: 'All-ceramic crowns',
            description: 'Restore damaged or heavily filled teeth.',
          },
          {
            title: 'Gum contouring',
            description: 'Laser reshaping for a balanced gum line.',
          },
          {
            title: 'Clear aligners or braces',
            description: 'Straighten teeth before cosmetic work.',
          },
          {
            title: 'Dental implants',
            description: 'Replace missing teeth with natural-looking crowns.',
          },
          {
            title: 'Composite bonding',
            description: 'Repair small chips and close minor gaps.',
          },
        ],
      },
      calloutSection: {
        eyebrow: 'Digital Preview',
        heading: 'How Digital Smile Design Works',
        content:
          'We take high-resolution photographs, a short video and a 3D scan of your teeth. Using digital smile design software, your cosmetic dentist designs the ideal tooth shape and proportions for your face. In many cases we create a mock-up – a temporary preview placed directly on your teeth – so you can see and feel your future smile in the mirror before we proceed. You stay in control of the final look.',
      },
      pricing: {
        eyebrow: 'Transparent Pricing',
        heading: 'Smile Makeover Cost in Hyderabad',
        intro:
          'Because every smile makeover is unique, cost depends on the number of teeth involved and the treatments chosen. Here is an indicative guide:',
        rows: [
          { treatment: 'Teeth whitening + composite bonding', indiaCost: '₹15,000 – ₹50,000' },
          { treatment: 'Composite veneers (6–8 front teeth)', indiaCost: '₹30,000 – ₹80,000' },
          { treatment: 'Porcelain / E-max veneers (6–8 front teeth)', indiaCost: '₹90,000 – ₹2,40,000' },
          {
            treatment: 'Full smile makeover with veneers, crowns and gum contouring',
            indiaCost: '₹1,50,000 – ₹5,00,000',
          },
        ],
        disclaimer: 'You receive a detailed, itemised plan after your smile design consultation.',
      },
      steps: {
        heading: 'The Smile Makeover Process',
        items: [
          {
            title: 'Smile consultation',
            description: 'Discuss what you like and dislike about your smile.',
          },
          {
            title: 'Records',
            description: 'Photographs, video, X-rays and 3D scan.',
          },
          {
            title: 'Digital smile design and mock-up',
            description: 'Preview and approve your new smile.',
          },
          {
            title: 'Preparation',
            description: 'Minimal tooth preparation where required, with temporaries.',
          },
          {
            title: 'Final restorations',
            description: 'Custom veneers or crowns bonded in place.',
          },
          {
            title: 'Review',
            description: 'Final polish, bite check and care instructions.',
          },
        ],
      },
      nriSection: {
        eyebrow: 'Weddings & NRI Visits',
        heading: 'Smile Makeover Before a Wedding or Event',
        content:
          'Many patients plan a smile makeover before a wedding, a milestone celebration or a family event in India. A veneer-based makeover can typically be completed in 7 to 10 days, making it ideal for NRIs on a short visit. Plan ahead: share your photographs and event date with us and we will design a schedule that delivers your new smile in time.',
      },
      candidateSection: {
        eyebrow: 'Eligibility',
        heading: 'Are You a Good Candidate for a Smile Makeover?',
        content:
          'Most adults with healthy gums and teeth can benefit from a smile makeover. Before any cosmetic work, we make sure the foundation is healthy: active decay is treated, gum inflammation is controlled and any bite problems are assessed. If you grind your teeth, we plan for a protective night guard so your new restorations last. Patients with significant crowding may be advised to straighten their teeth with aligners first, which often means fewer and thinner veneers later. This step-by-step, health-first approach is what keeps results looking beautiful for years.',
      },
      whyChoose: {
        heading: 'Why Choose Our Cosmetic Dentists in Hyderabad?',
        items: [
          { title: 'Dedicated cosmetic dentists with advanced aesthetic training.' },
          { title: 'Digital smile design and mock-ups for predictable results.' },
          { title: 'Premium ceramic materials and experienced dental technicians.' },
          { title: 'Minimally invasive approach – we preserve as much natural tooth as possible.' },
          { title: 'Natural-looking results that suit your face, not a one-size-fits-all smile.' },
        ],
      },
      faqs: [
        {
          q: 'How long does a smile makeover take?',
          a: 'Simple makeovers take one or two visits. Veneer-based makeovers usually take 7 to 10 days. Makeovers involving aligners or implants take longer.',
        },
        {
          q: 'Will my teeth look natural?',
          a: 'Yes. We design tooth shape, colour and translucency to match your face and skin tone, avoiding an artificial look.',
        },
        {
          q: 'Is a smile makeover painful?',
          a: 'Most procedures need only local anaesthesia, and many, like whitening and bonding, need none at all.',
        },
        {
          q: 'How long do the results last?',
          a: 'Porcelain veneers and crowns can last 10 to 15 years or more with good care. Whitening results last 1 to 3 years depending on habits.',
        },
      ],
      closing: {
        heading: 'Design Your New Smile Today',
        subheading:
          'Your dream smile is one consultation away. Meet our cosmetic dentist, preview your results and get a personalised plan.',
        button: {
          label: 'Book Your Smile Makeover Consultation',
          link: '/consultation?type=smile-makeover',
        },
        whatsappLabel: 'WhatsApp +91 90309 91859',
      },
    },
  },

  'dental-veneers-hyderabad': {
    slug: 'dental-veneers-hyderabad',
    aliases: ['dental-veneers', 'veneers', 'dental-veneers-hyderabad'],
    seo: {
      title: 'Dental Veneers Cost in Hyderabad | Porcelain & E-max | Atidi',
      description:
        'Dental veneers in Hyderabad – porcelain, E-max and composite veneers for a natural, bright smile. Clear per-tooth veneer cost and digital smile preview.',
      keywords:
        'dental veneers cost in hyderabad, dental veneers hyderabad, porcelain veneers hyderabad, composite veneers hyderabad, emax veneers cost hyderabad',
      canonical: '/dental-veneers-hyderabad',
    },
    data: {
      hero: {
        eyebrow: 'Porcelain, E-max & Composite Veneers · Hyderabad',
        headline: 'Dental Veneers in Hyderabad – Natural-Looking Veneers at Transparent Prices',
        subheadline:
          'Porcelain, E-max, and composite veneers designed for a natural, bright smile — clear per-tooth pricing and digital smile preview.',
        ctaPrimary: {
          label: 'Get Your Veneers Cost Estimate',
          link: '/consultation?type=veneers',
        },
        ctaSecondary: {
          label: 'Book a Smile Preview',
          link: '/consultation?type=smile-preview',
        },
      },
      intro: {
        eyebrow: 'Cosmetic Veneers',
        heading: 'Natural-looking veneers crafted for your smile.',
        content:
          'Dental veneers are thin, custom-made shells bonded to the front surface of your teeth to improve their colour, shape, size and alignment. They are one of the fastest ways to transform a smile – correcting stains that whitening cannot remove, closing small gaps, repairing chips and making uneven teeth look uniform and balanced. At Atidi NRI Care, our cosmetic dentists design veneers in Hyderabad that look natural, feel comfortable and last for years.',
      },
      overview: {
        heading: 'Are Veneers Right for You?',
        content:
          'Veneers work best when your teeth and gums are healthy and you have enough enamel for the veneers to bond to. If you have active decay, gum disease or heavy grinding, we treat or manage these first. Patients with significantly crooked teeth may be better served by aligners followed by fewer veneers, which preserves more natural tooth structure. During your consultation, our cosmetic dentist will check your bite, enamel and gum line and tell you honestly whether veneers, bonding, whitening or a combination will give you the most natural and long-lasting result.',
      },
      benefits: {
        eyebrow: 'Ideal Candidates',
        heading: 'Who Are Veneers For?',
        items: [
          {
            title: 'Deep intrinsic stains',
            description: 'Teeth with deep stains that do not respond to whitening.',
          },
          {
            title: 'Chipped, cracked or worn front teeth',
            description: 'Restores smooth, even tooth edges and strength.',
          },
          {
            title: 'Small gaps between teeth',
            description: 'Closes unwanted spacing naturally without braces.',
          },
          {
            title: 'Slightly crooked or uneven teeth',
            description: 'Ideal where orthodontic treatment is not preferred.',
          },
          {
            title: 'Irregular tooth size or shape',
            description: 'Teeth that look too small, short or irregular in shape.',
          },
        ],
      },
      midCta: {
        heading: 'Wondering if veneers suit your smile?',
        subheading: 'Book a consultation and digital preview – call +91 90309 91859.',
        button: {
          label: 'Call +91 90309 91859',
          link: 'tel:+919030991859',
        },
      },
      optionsSection: {
        eyebrow: 'Veneer Materials',
        heading: 'Types of Dental Veneers',
        items: [
          {
            title: 'Porcelain veneers',
            description:
              'Made from high-grade dental ceramic, porcelain veneers reflect light like natural enamel and resist staining. They are strong, long-lasting and ideal for a complete smile transformation.',
          },
          {
            title: 'E-max (lithium disilicate) veneers',
            description:
              'A premium ceramic known for exceptional strength and lifelike translucency. E-max veneers can be made very thin, which means minimal tooth preparation.',
          },
          {
            title: 'Composite veneers',
            description:
              'Made from tooth-coloured resin and sculpted directly on your teeth in a single visit. More affordable and repairable, though less stain-resistant and shorter-lasting than porcelain.',
          },
          {
            title: 'No-prep / minimal-prep veneers',
            description:
              'Ultra-thin veneers that require little or no removal of tooth structure – suitable for selected cases.',
          },
        ],
      },
      calloutSection: {
        eyebrow: 'Material Comparison',
        heading: 'Porcelain vs Composite Veneers',
        content:
          'Porcelain and E-max veneers last longer, resist stains better and look more natural, making them the preferred choice for a long-term smile makeover. Composite veneers cost less, can be completed in one visit and are easier to repair, making them a good option for younger patients or smaller corrections. Our cosmetic dentist will help you weigh appearance, durability and budget.',
      },
      pricing: {
        eyebrow: 'Transparent Pricing',
        heading: 'Dental Veneers Cost in Hyderabad',
        intro:
          'The dental veneers cost in Hyderabad depends on the material, the number of teeth and the complexity of the case. Here is an indicative per-tooth guide:',
        rows: [
          { treatment: 'Composite veneers', indiaCost: '₹4,000 – ₹10,000 per tooth' },
          { treatment: 'Porcelain veneers', indiaCost: '₹10,000 – ₹20,000 per tooth' },
          { treatment: 'E-max veneers', indiaCost: '₹15,000 – ₹30,000 per tooth' },
          { treatment: 'Premium / no-prep veneers', indiaCost: '₹20,000 – ₹35,000 per tooth' },
        ],
        disclaimer:
          'Most patients choose 6 to 10 veneers for the teeth visible when they smile. You receive a full quote after your consultation, including the smile design, temporary veneers and final veneers.',
      },
      steps: {
        heading: 'The Veneers Procedure',
        items: [
          {
            title: 'Consultation',
            description: 'Discuss your goals, check gum health and take photographs.',
          },
          {
            title: 'Smile design and mock-up',
            description: 'Preview the shape and shade of your new veneers.',
          },
          {
            title: 'Tooth preparation',
            description: 'A very thin layer of enamel is reshaped, usually under local anaesthesia.',
          },
          {
            title: 'Digital scan and temporaries',
            description: 'A precise scan is sent to the lab; temporary veneers are fitted.',
          },
          {
            title: 'Bonding',
            description: 'The final veneers are tried in, approved by you and bonded permanently.',
          },
          {
            title: 'Review',
            description: 'Bite adjustment and polishing for a perfect finish.',
          },
        ],
      },
      nriSection: {
        eyebrow: 'NRI Care',
        heading: 'Veneers for NRI Patients',
        content:
          'Porcelain or E-max veneers typically take 5 to 10 days from preparation to final bonding, so they fit comfortably into a short visit to Hyderabad. Composite veneers can be done in a single day. Share a smiling photograph with us before you travel and our cosmetic dentist will suggest the number of veneers and an estimated cost.',
      },
      candidateSection: {
        eyebrow: 'Care Tips',
        heading: 'Caring for Your Veneers',
        content:
          '• Brush twice a day with a non-abrasive toothpaste and floss daily.\n• Avoid biting hard objects like ice, pens or nutshells.\n• Wear a night guard if you grind your teeth.\n• Visit for check-ups and professional cleaning every six months.',
      },
      whyChoose: {
        heading: 'Why Choose Atidi NRI Care for Veneers?',
        items: [
          { title: 'Experienced cosmetic dentists with an eye for natural aesthetics.' },
          { title: 'Digital smile design and mock-ups before treatment.' },
          { title: 'Premium ceramic materials and skilled lab technicians.' },
          { title: 'Minimal-preparation approach to protect natural teeth.' },
          { title: 'Clear per-tooth pricing with no surprises.' },
        ],
      },
      faqs: [
        {
          q: 'How long do veneers last?',
          a: 'Porcelain and E-max veneers typically last 10 to 15 years or more. Composite veneers usually last 4 to 7 years.',
        },
        {
          q: 'Are veneers permanent?',
          a: 'Porcelain veneers usually require a thin layer of enamel to be removed, so they are considered a permanent treatment. No-prep options may be reversible in some cases.',
        },
        {
          q: 'Do veneers look fake?',
          a: 'Not when they are designed well. We customise shape, shade and translucency to suit your face.',
        },
        {
          q: 'Can veneers be whitened?',
          a: 'No. If you want a brighter shade, we recommend whitening your natural teeth before the veneer shade is selected.',
        },
      ],
      closing: {
        heading: 'Book Your Veneers Consultation',
        subheading:
          'Get a brighter, more even smile in days. Meet our cosmetic dentist and receive a personalised veneers plan and cost.',
        button: {
          label: 'Book Your Veneers Consultation',
          link: '/consultation?type=veneers',
        },
        whatsappLabel: 'WhatsApp +91 90309 91859',
      },
    },
  },

  'teeth-whitening-hyderabad': {
    slug: 'teeth-whitening-hyderabad',
    aliases: ['teeth-whitening', 'whitening', 'teeth-whitening-hyderabad'],
    seo: {
      title: 'Teeth Whitening in Hyderabad | Laser Whitening Cost | Atidi',
      description:
        'Professional teeth whitening in Hyderabad – brighten your smile up to several shades in one visit. Safe in-office and take-home options. See whitening cost.',
      keywords:
        'teeth whitening in hyderabad, teeth whitening cost in hyderabad, laser teeth whitening hyderabad, professional teeth whitening hyderabad, teeth bleaching hyderabad',
      canonical: '/teeth-whitening-hyderabad',
    },
    data: {
      hero: {
        eyebrow: 'Professional Teeth Whitening · Hyderabad',
        headline: 'Professional Teeth Whitening in Hyderabad – A Brighter Smile in One Visit',
        subheadline:
          'Brighten your smile by several shades in a single dentist-supervised appointment — safe in-office laser/LED and take-home options with clear pricing.',
        ctaPrimary: {
          label: 'Book Your Whitening Session',
          link: '/consultation?type=whitening',
        },
        ctaSecondary: {
          label: 'Ask About Teeth Whitening Cost',
          link: '/consultation?type=estimate',
        },
      },
      intro: {
        eyebrow: 'Dentist-Controlled Brightening',
        heading: 'Safely lift years of stains in a single one-hour visit.',
        content:
          'Tea, coffee, turmeric-rich food, smoking and simply getting older can all leave teeth looking yellow or dull. Professional teeth whitening safely lifts these stains and can brighten your smile by several shades – often in a single one-hour appointment. At Atidi NRI Care, teeth whitening in Hyderabad is carried out by dentists using clinically proven whitening systems, with protection for your gums and sensitivity care built into every treatment.',
      },
      overview: {
        heading: 'Why Choose Professional Whitening Over Store Kits?',
        content:
          'Over-the-counter whitening strips and toothpastes contain low concentrations of whitening agents and mainly remove surface stains. Professional whitening uses higher-strength, dentist-controlled gels that penetrate deeper stains safely. Your gums are protected, sensitivity is managed, and results are faster, more even and longer lasting. A dentist also checks that whitening is suitable for you – for example, existing crowns and fillings do not whiten.',
      },
      benefits: {
        eyebrow: 'Aftercare & Longevity',
        heading: 'How to Make Your Results Last',
        items: [
          {
            title: '48-hour stain-free window',
            description:
              'Avoid tea, coffee, red wine, cola and strongly coloured food for 48 hours after whitening.',
          },
          {
            title: 'Rinse after staining foods',
            description: 'Rinse with water after staining foods and drinks to prevent pigment build-up.',
          },
          {
            title: 'Consistent hygiene & cleans',
            description: 'Brush twice daily and get a professional clean every six months.',
          },
          {
            title: 'Occasional home top-ups',
            description: 'Use your custom take-home kit for occasional shade touch-ups.',
          },
          {
            title: 'Avoid smoking and tobacco',
            description: 'Eliminating tobacco keeps your brightened shade clear much longer.',
          },
        ],
      },
      midCta: {
        heading: 'Want a brighter smile before your next event?',
        subheading: 'Book an in-office whitening session – call +91 90309 91859.',
        button: {
          label: 'Call +91 90309 91859',
          link: 'tel:+919030991859',
        },
      },
      optionsSection: {
        eyebrow: 'Whitening Systems',
        heading: 'Teeth Whitening Options at Atidi NRI Care',
        items: [
          {
            title: 'In-office (laser / LED) whitening',
            description:
              'Our fastest option. A professional whitening gel is applied and activated with a light source. In about 60 to 90 minutes, most patients see a noticeable improvement of several shades.',
          },
          {
            title: 'Take-home whitening kits',
            description:
              'Custom-made trays and professional-grade gel that you use at home for 1 to 2 weeks. Ideal for gradual whitening, sensitive teeth, or maintaining results after in-office whitening.',
          },
          {
            title: 'Combination whitening',
            description:
              'In-office whitening followed by a take-home kit for top-ups – for the brightest and most long-lasting results.',
          },
        ],
      },
      calloutSection: {
        eyebrow: 'Safety & Smile Planning',
        heading: 'Is Teeth Whitening Safe?',
        content:
          'Yes, when performed or supervised by a dentist. Professional whitening does not weaken enamel. Some people experience temporary sensitivity for 24 to 48 hours, which we minimise with desensitising agents. Whitening is not recommended during pregnancy or breastfeeding, or for children under 16.\nCombining Whitening With Other Treatments: Whitening is often the first step of a smile makeover. If you plan to get crowns, veneers or tooth-coloured fillings on your front teeth, whitening first lets us match the new restorations to your brighter shade.',
      },
      pricing: {
        eyebrow: 'Transparent Pricing',
        heading: 'Teeth Whitening Cost in Hyderabad',
        intro:
          'Teeth whitening cost in Hyderabad depends on the method and the brand of whitening system used. Here is an indicative guide:',
        rows: [
          { treatment: 'In-office laser / LED whitening', indiaCost: '₹8,000 – ₹20,000' },
          { treatment: 'Take-home whitening kit with custom trays', indiaCost: '₹5,000 – ₹12,000' },
          { treatment: 'Combination in-office + take-home', indiaCost: '₹12,000 – ₹25,000' },
          {
            treatment: 'Scaling and polishing (recommended before whitening)',
            indiaCost: '₹1,000 – ₹2,500',
          },
        ],
        disclaimer:
          'We always check your teeth first and recommend a cleaning before whitening if needed, so the whitening gel works evenly.',
      },
      steps: {
        heading: 'The Whitening Procedure',
        items: [
          {
            title: 'Consultation',
            description: 'We check your teeth and gums and record your current shade.',
          },
          {
            title: 'Cleaning',
            description: 'Scaling and polishing removes plaque and surface stains.',
          },
          {
            title: 'Gum protection',
            description: 'A protective barrier is applied to keep the gel off your gums.',
          },
          {
            title: 'Whitening',
            description: 'The gel is applied and activated in short cycles.',
          },
          {
            title: 'Shade check',
            description: 'We compare the new shade with your starting point.',
          },
          {
            title: 'Aftercare',
            description: 'A desensitising treatment and simple dietary advice.',
          },
        ],
      },
      nriSection: {
        eyebrow: 'NRI Care',
        heading: 'Teeth Whitening for NRIs',
        content:
          'In-office whitening is completed in a single appointment, making it one of the easiest treatments to fit into a short visit to Hyderabad. Many NRIs pair it with a check-up and cleaning, or with a full smile makeover. We can also provide a take-home kit with custom trays so you can maintain your results abroad.',
      },
      candidateSection: {
        eyebrow: 'Eligibility',
        heading: 'Who Should Consider Teeth Whitening?',
        content:
          'Whitening works best for yellow or brown stains caused by food, drinks, tobacco and ageing. It is a great choice before a wedding, a job interview, a family function or simply when you want a fresher look. Grey stains caused by certain medicines, or white spots from fluorosis, may respond less to whitening – in such cases our dentist may suggest bonding or veneers instead. If you have exposed roots, cavities or gum problems, these are treated first so whitening is comfortable and safe. A quick consultation tells you exactly what result you can expect.',
      },
      whyChoose: {
        heading: 'Why Choose Atidi NRI Care?',
        items: [
          { title: 'Whitening performed by qualified dentists, not technicians.' },
          { title: 'Clinically proven whitening systems.' },
          { title: 'Gum protection and sensitivity management included.' },
          { title: 'Honest shade assessment – we tell you what result to expect.' },
          { title: 'Comfortable clinic and quick appointments.' },
        ],
      },
      faqs: [
        {
          q: 'How long does teeth whitening last?',
          a: 'Results typically last 1 to 3 years, depending on diet, smoking and oral hygiene. Occasional top-ups help maintain your shade.',
        },
        {
          q: 'Does teeth whitening cause sensitivity?',
          a: 'Some patients feel mild sensitivity for a day or two. We use desensitising products to keep you comfortable.',
        },
        {
          q: 'Will whitening work on crowns or veneers?',
          a: 'No. Whitening works only on natural teeth. Visible crowns or fillings may need replacement to match your new shade.',
        },
        {
          q: 'How many shades whiter will my teeth get?',
          a: 'Most patients see an improvement of several shades, but results vary depending on the type of stain.',
        },
      ],
      closing: {
        heading: 'Book Your Teeth Whitening Appointment',
        subheading:
          'Brighten your smile safely and quickly with professional whitening. Book your session today.',
        button: {
          label: 'Book Teeth Whitening',
          link: '/consultation?type=whitening',
        },
        whatsappLabel: 'WhatsApp +91 90309 91859',
      },
    },
  },

  'dental-crowns-hyderabad': {
    slug: 'dental-crowns-hyderabad',
    aliases: ['dental-crowns', 'crowns', 'dental-crowns-hyderabad'],
    seo: {
      title: 'Dental Crown Cost in Hyderabad | Zirconia & E-max | Atidi',
      description:
        'Dental crowns in Hyderabad – zirconia, E-max and metal-ceramic tooth caps with digital scanning. Clear dental crown cost per tooth. Fast turnaround for NRIs.',
      keywords:
        'dental crown cost in hyderabad, dental crowns hyderabad, zirconia crown cost hyderabad, emax crown hyderabad, tooth cap cost hyderabad, dental bridge hyderabad',
      canonical: '/dental-crowns-hyderabad',
    },
    data: {
      hero: {
        eyebrow: 'Zirconia, E-max & Tooth Caps · Hyderabad',
        headline: 'Dental Crowns in Hyderabad – Strong, Natural-Looking Tooth Caps at Clear Prices',
        subheadline:
          'Zirconia, E-max, and metal-ceramic tooth caps crafted with digital scanning — clear per-tooth cost and fast 3–5 day turnaround for NRIs.',
        ctaPrimary: {
          label: 'Get Your Crown Cost Estimate',
          link: '/consultation?type=crowns',
        },
        ctaSecondary: {
          label: 'Book a Digital Scan',
          link: '/consultation?type=scan',
        },
      },
      intro: {
        eyebrow: 'Restorative Dentistry',
        heading: 'Restore strength, shape, and natural aesthetics to damaged teeth.',
        content:
          'A dental crown, commonly called a tooth cap, covers a damaged tooth completely and restores its shape, strength and appearance. Crowns are used after root canal treatment, for teeth with large fillings, for cracked or broken teeth, on top of dental implants, and to improve the look of discoloured or misshapen teeth. At Atidi NRI Care, we create dental crowns in Hyderabad using digital scanning and premium materials, so each crown fits precisely and blends naturally with your smile.',
      },
      overview: {
        heading: 'Crowns vs Fillings vs Onlays',
        content:
          'Not every damaged tooth needs a crown. Small cavities are best treated with fillings, and medium-sized damage can sometimes be restored with an inlay or onlay that preserves more natural tooth. Crowns are recommended when the tooth needs full coverage for strength. Our dentists always choose the most conservative option that will last.',
      },
      benefits: {
        eyebrow: 'Indications',
        heading: 'When Do You Need a Dental Crown?',
        items: [
          {
            title: 'After root canal treatment',
            description: 'Protects the weakened tooth against fractures during chewing.',
          },
          {
            title: 'Large fillings with little tooth left',
            description: 'Reinforces teeth that no longer have enough natural structure.',
          },
          {
            title: 'Cracked, chipped or broken teeth',
            description: 'Restores full strength, bite comfort and appearance.',
          },
          {
            title: 'Covering a dental implant',
            description: 'Completes an implant with a lifelike custom tooth.',
          },
          {
            title: 'Supporting a dental bridge',
            description: 'Anchors a fixed bridge replacing a missing tooth.',
          },
          {
            title: 'Improving shape or colour',
            description: 'Enhances heavily discoloured or misshapen teeth naturally.',
          },
        ],
      },
      midCta: {
        heading: 'Have a broken tooth or a recent root canal?',
        subheading: 'Book a crown consultation – call +91 90309 91859.',
        button: {
          label: 'Call +91 90309 91859',
          link: 'tel:+919030991859',
        },
      },
      optionsSection: {
        eyebrow: 'Crown Materials',
        heading: 'Types of Dental Crowns',
        items: [
          {
            title: 'Zirconia crowns',
            description:
              'Extremely strong and metal-free, zirconia crowns are ideal for back teeth that take heavy chewing forces. High-translucency zirconia is also used for front teeth with excellent aesthetics.',
          },
          {
            title: 'E-max (lithium disilicate) crowns',
            description:
              'The most lifelike option for front teeth, with natural translucency and shine. Strong enough for most situations and highly resistant to staining.',
          },
          {
            title: 'Porcelain-fused-to-metal (PFM) crowns',
            description:
              'A metal base with porcelain on top. Durable and economical, though a thin dark line may become visible at the gum over time.',
          },
          {
            title: 'Full-metal crowns',
            description:
              'Very strong and long-lasting, used mainly for back teeth where appearance is less important.',
          },
          {
            title: 'Implant crowns',
            description:
              'Custom crowns, usually zirconia or porcelain, attached to dental implants to replace missing teeth.',
          },
        ],
      },
      calloutSection: {
        eyebrow: 'Fixed Tooth Replacement',
        heading: 'Dental Bridges for Missing Teeth',
        content:
          'When a tooth is missing and an implant is not suitable or preferred, a dental bridge can fill the gap. The teeth on either side are prepared and crowned, and a replacement tooth is fused between them to form one fixed unit. Bridges are made in the same materials as crowns – zirconia, E-max or metal-ceramic – and can be completed in about a week. Our dentist will compare bridges and implants with you so you can choose the most suitable long-term option.',
      },
      pricing: {
        eyebrow: 'Transparent Pricing',
        heading: 'Dental Crown Cost in Hyderabad',
        intro:
          'The dental crown cost in Hyderabad depends mainly on the material and the brand of ceramic used. Here is an indicative per-tooth guide:',
        rows: [
          { treatment: 'Metal crown', indiaCost: '₹2,500 – ₹5,000' },
          { treatment: 'Porcelain-fused-to-metal (PFM) crown', indiaCost: '₹4,000 – ₹8,000' },
          { treatment: 'Zirconia crown', indiaCost: '₹10,000 – ₹18,000' },
          { treatment: 'Premium / high-translucency zirconia', indiaCost: '₹15,000 – ₹22,000' },
          { treatment: 'E-max crown', indiaCost: '₹14,000 – ₹22,000' },
          {
            treatment: 'Dental bridge',
            indiaCost: 'Priced per unit based on material',
          },
        ],
        disclaimer:
          "Each zirconia and E-max crown comes with a manufacturer's warranty card. You will receive an exact quote after examination.",
      },
      steps: {
        heading: 'The Dental Crown Procedure',
        items: [
          {
            title: 'Examination and X-ray',
            description: 'We check the tooth, root and surrounding bone.',
          },
          {
            title: 'Tooth preparation',
            description: 'The tooth is shaped to make room for the crown under local anaesthesia.',
          },
          {
            title: 'Digital scan or impression',
            description: 'Precise records are sent to the dental lab.',
          },
          {
            title: 'Temporary crown',
            description: 'Protects your tooth while the final crown is made.',
          },
          {
            title: 'Final fitting',
            description: 'The crown is tried in, adjusted for bite and colour, and cemented permanently.',
          },
        ],
      },
      nriSection: {
        eyebrow: 'NRI Care',
        heading: 'Dental Crowns for NRI Patients',
        content:
          'Crowns usually take 3 to 5 working days from preparation to final fitting, so you can comfortably complete them during a short trip to Hyderabad. If you are combining crowns with root canal treatment, we sequence appointments so everything is finished before you fly. Share your recent X-ray with us and we will estimate the number of visits and the total cost.',
      },
      candidateSection: {
        eyebrow: 'Care Tips',
        heading: 'Caring for Your Crown',
        content:
          '• Brush twice daily and floss around the crown, especially at the gum line.\n• Avoid chewing ice, hard candy or using teeth to open packets.\n• Use a night guard if you grind or clench your teeth.\n• Visit every six months for check-ups and cleaning.',
      },
      whyChoose: {
        heading: 'Why Choose Atidi NRI Care for Crowns?',
        items: [
          { title: 'Digital scanning for accurate fit and comfort.' },
          { title: 'Premium zirconia and E-max materials with warranty.' },
          { title: 'Shade matching for crowns that blend with your natural teeth.' },
          { title: 'Quick turnaround suited to NRI schedules.' },
          { title: 'Transparent per-tooth pricing.' },
        ],
      },
      faqs: [
        {
          q: 'How long does a dental crown last?',
          a: 'With good care, crowns typically last 10 to 15 years, and zirconia crowns often last longer.',
        },
        {
          q: 'Is getting a crown painful?',
          a: 'No. Tooth preparation is done under local anaesthesia. Mild sensitivity for a few days is normal.',
        },
        {
          q: 'Which crown is best for back teeth?',
          a: 'Zirconia is usually the best choice for back teeth because of its strength and durability.',
        },
        {
          q: 'Can a crown be placed the same day?',
          a: 'Most crowns take a few days because they are custom-made in a lab. A temporary crown protects your tooth in the meantime.',
        },
      ],
      closing: {
        heading: 'Book Your Dental Crown Consultation',
        subheading:
          'Restore strength and confidence to damaged teeth with crowns that look and feel natural. Book your appointment today.',
        button: {
          label: 'Book Your Crown Consultation',
          link: '/consultation?type=crowns',
        },
        whatsappLabel: 'WhatsApp +91 90309 91859',
      },
    },
  },

  'dentures-hyderabad': {
    slug: 'dentures-hyderabad',
    aliases: ['dentures', 'dentures-hyderabad'],
    seo: {
      title: 'Dentures in Hyderabad | Complete, Partial & Implant Dentures',
      description:
        'Comfortable, natural-looking dentures in Hyderabad – complete, partial, flexible and implant-supported dentures by specialist prosthodontists. See costs.',
      keywords:
        'dentures in hyderabad, dentures cost in hyderabad, complete dentures hyderabad, partial dentures hyderabad, implant supported dentures hyderabad, flexible dentures hyderabad',
      canonical: '/dentures-hyderabad',
    },
    data: {
      hero: {
        eyebrow: 'Complete, Partial & Implant Dentures · Hyderabad',
        headline: 'Dentures in Hyderabad – Comfortable, Natural-Looking Teeth Made for You',
        subheadline:
          'Complete, partial, flexible, and implant-supported dentures designed by specialist prosthodontists for fit, comfort, and a natural look.',
        ctaPrimary: {
          label: 'Book a Denture Consultation',
          link: '/consultation?type=dentures',
        },
        ctaSecondary: {
          label: 'Ask About Implant-Supported Dentures',
          link: '/consultation?type=overdentures',
        },
      },
      intro: {
        eyebrow: 'Prosthodontic Care',
        heading: 'Eat, speak, and smile with renewed comfort and confidence.',
        content:
          'Losing teeth can make eating, speaking and smiling difficult. Well-made dentures restore your ability to chew, support your facial muscles so you look younger, and give you the confidence to smile again. At Atidi NRI Care, dentures in Hyderabad are designed by specialist prosthodontists who focus on fit, comfort and natural appearance – whether you need a full set, a partial denture or a more secure implant-supported option.',
      },
      overview: {
        heading: 'Dentures vs Dental Implants',
        content:
          'Conventional dentures are the most affordable way to replace many teeth, but they can move while eating and may need relining over time as the jawbone changes. Implant-supported dentures or full mouth implants offer far greater stability and help preserve bone. Our prosthodontist will explain each option honestly so you can choose what suits your health, lifestyle and budget.',
      },
      benefits: {
        eyebrow: 'Key Advantages',
        heading: 'Benefits of Well-Made Dentures',
        items: [
          {
            title: 'Restores chewing & nutrition',
            description: 'Restore chewing ability and enjoy a fuller, more nutritious diet.',
          },
          {
            title: 'Supports facial contours',
            description: 'Support lips and cheeks to prevent a sunken facial appearance.',
          },
          {
            title: 'Clearer speech',
            description: 'Improve speech clarity and pronunciation naturally.',
          },
          {
            title: 'Natural, confident smile',
            description: 'Bring back a natural-looking smile customised to your face.',
          },
          {
            title: 'Affordable solution',
            description: 'Cost-effective compared with fixed full-arch alternatives.',
          },
        ],
      },
      midCta: {
        heading: 'Tired of loose dentures?',
        subheading: 'Ask about implant-supported dentures – call +91 90309 91859.',
        button: {
          label: 'Call +91 90309 91859',
          link: 'tel:+919030991859',
        },
      },
      optionsSection: {
        eyebrow: 'Denture Options',
        heading: 'Types of Dentures We Offer',
        items: [
          {
            title: 'Complete dentures',
            description:
              'For patients who have lost all teeth in one or both jaws. Custom-made to fit your gums and designed to look natural with your face.',
          },
          {
            title: 'Partial dentures',
            description:
              'Replace a few missing teeth while preserving remaining natural teeth. Available with metal (cast) frameworks for strength or acrylic bases for affordability.',
          },
          {
            title: 'Flexible dentures',
            description:
              'Made from a flexible nylon-based material with gum-coloured clasps. Lightweight, comfortable and more discreet than metal clasps.',
          },
          {
            title: 'Immediate dentures',
            description:
              'Prepared before teeth are removed and fitted on the same day as extractions, so you are never without teeth.',
          },
          {
            title: 'Implant-supported dentures (overdentures)',
            description:
              'Dentures that clip onto two to four dental implants. They do not slip while eating or speaking and dramatically improve comfort and confidence.',
          },
        ],
      },
      calloutSection: {
        eyebrow: 'Adjustment Guide',
        heading: 'Getting Used to New Dentures',
        content:
          'The first few weeks with new dentures are an adjustment period. Start with soft foods cut into small pieces and chew slowly on both sides of your mouth to keep the denture balanced. Reading aloud helps your tongue and cheek muscles adapt and improves speech quickly. Increased saliva and minor sore spots are normal at first – do not try to adjust the denture yourself. Come in for your scheduled review visits, where we make small adjustments that make a big difference to comfort. Most patients feel confident eating and speaking within a month.',
      },
      pricing: {
        eyebrow: 'Transparent Pricing',
        heading: 'Dentures Cost in Hyderabad',
        intro:
          'The cost of dentures in Hyderabad depends on the type of denture, the materials used and whether implants are involved. Here is an indicative guide:',
        rows: [
          { treatment: 'Complete denture (single jaw, standard acrylic)', indiaCost: '₹10,000 – ₹20,000' },
          { treatment: 'Complete dentures (both jaws, premium teeth)', indiaCost: '₹25,000 – ₹60,000' },
          { treatment: 'Acrylic partial denture', indiaCost: '₹5,000 – ₹15,000' },
          { treatment: 'Cast metal partial denture', indiaCost: '₹15,000 – ₹35,000' },
          { treatment: 'Flexible denture', indiaCost: '₹12,000 – ₹30,000' },
          { treatment: 'Implant-supported overdenture (per jaw)', indiaCost: '₹80,000 – ₹1,80,000' },
        ],
        disclaimer:
          'Your quote is confirmed after examination and includes adjustment visits after delivery.',
      },
      steps: {
        heading: 'The Denture-Making Process',
        items: [
          {
            title: 'Consultation',
            description: 'Examination of gums, remaining teeth and jaw; X-rays if required.',
          },
          {
            title: 'Impressions',
            description: 'Precise impressions of your gums and jaw.',
          },
          {
            title: 'Bite registration',
            description: 'Recording how your jaws meet for a comfortable, balanced bite.',
          },
          {
            title: 'Try-in',
            description: 'You see and approve the teeth arrangement, shape and shade before the final denture is made.',
          },
          {
            title: 'Delivery',
            description: 'Your denture is fitted, adjusted and explained.',
          },
          {
            title: 'Follow-up',
            description: 'Small adjustments in the first few weeks for maximum comfort.',
          },
        ],
      },
      nriSection: {
        eyebrow: 'NRI Families',
        heading: 'Dentures for Parents of NRIs',
        content:
          'Many of our denture patients are parents of NRIs living in Hyderabad. We make the process easy for families abroad: our coordinator shares the treatment plan, appointment updates and invoices with you by email or WhatsApp, and we can arrange appointment times that suit elderly patients. If you are visiting Hyderabad yourself, complete dentures can usually be made in 5 to 7 visits over about two weeks.',
      },
      candidateSection: {
        eyebrow: 'Care Tips',
        heading: 'Caring for Your Dentures',
        content:
          '• Remove and rinse dentures after meals.\n• Brush dentures daily with a soft brush and denture cleanser, not regular toothpaste.\n• Soak dentures overnight to keep them moist and give your gums rest.\n• Handle carefully over a towel or basin of water to avoid breakage.\n• Visit yearly for a check-up and fit assessment.',
      },
      whyChoose: {
        heading: 'Why Choose Atidi NRI Care for Dentures?',
        items: [
          { title: 'Dentures designed by specialist prosthodontists.' },
          { title: 'Premium denture teeth for a natural look.' },
          { title: 'Try-in stage so you approve the appearance before completion.' },
          { title: 'Implant-supported options for extra stability.' },
          { title: 'Gentle, patient care for senior citizens.' },
        ],
      },
      faqs: [
        {
          q: 'How long does it take to get dentures?',
          a: 'Complete dentures typically take 2 to 3 weeks across several short appointments. Immediate dentures are fitted on the day of extraction.',
        },
        {
          q: 'Will dentures feel uncomfortable?',
          a: 'It takes a few weeks to get used to new dentures. Minor sore spots are normal and we adjust them at follow-up visits.',
        },
        {
          q: 'How long do dentures last?',
          a: 'Dentures typically last 5 to 8 years, though they may need relining as the gums and bone change.',
        },
        {
          q: 'Can I sleep with my dentures?',
          a: 'We recommend removing dentures at night to let your gums rest and to keep them clean.',
        },
      ],
      closing: {
        heading: 'Book Your Denture Consultation',
        subheading:
          'Eat, speak and smile comfortably again. Meet our prosthodontist to find the right denture for you or your parents.',
        button: {
          label: 'Book a Denture Consultation',
          link: '/consultation?type=dentures',
        },
        whatsappLabel: 'WhatsApp +91 90309 91859',
      },
    },
  },

  'wisdom-tooth-removal-hyderabad': {
    slug: 'wisdom-tooth-removal-hyderabad',
    aliases: ['wisdom-teeth', 'wisdom-tooth-removal', 'wisdom-tooth-removal-hyderabad'],
    seo: {
      title: 'Wisdom Tooth Extraction in Hyderabad | Removal Cost | Atidi',
      description:
        'Safe, painless wisdom tooth extraction in Hyderabad by an oral surgeon. Impacted wisdom tooth surgery, quick recovery and clear removal cost. Book now.',
      keywords:
        'wisdom tooth extraction in hyderabad, wisdom tooth removal cost in hyderabad, impacted wisdom tooth surgery hyderabad, painless tooth extraction hyderabad, oral surgeon hyderabad',
      canonical: '/wisdom-tooth-removal-hyderabad',
    },
    data: {
      hero: {
        eyebrow: 'Oral & Maxillofacial Surgery · Hyderabad',
        headline: 'Wisdom Tooth Extraction in Hyderabad – Safe, Gentle Removal by Oral Surgeons',
        subheadline:
          'Safe, painless wisdom tooth extraction and impacted wisdom tooth surgery by an MDS oral surgeon — quick recovery and transparent cost.',
        ctaPrimary: {
          label: 'Book a Wisdom Tooth Assessment',
          link: '/consultation?type=wisdom-tooth',
        },
        ctaSecondary: {
          label: 'Same-Day Pain Relief',
          link: 'tel:+919030991859',
        },
      },
      intro: {
        eyebrow: 'Minimally Invasive Extraction',
        heading: 'Gentle wisdom tooth removal for a smoother, faster recovery.',
        content:
          'Wisdom teeth are the last molars to come in, usually between the ages of 17 and 25. In many people there is not enough space in the jaw for them to erupt properly, so they grow at an angle, stay partly under the gum or remain trapped in the bone. These impacted wisdom teeth can cause pain, swelling, infection and damage to neighbouring teeth. At Atidi NRI Care, wisdom tooth extraction in Hyderabad is carried out by an experienced oral and maxillofacial surgeon using gentle, minimally invasive techniques for a smoother recovery.',
      },
      overview: {
        heading: 'Do All Wisdom Teeth Need to Be Removed?',
        content:
          "No. Wisdom teeth that have erupted fully, are in a good position and can be cleaned properly may not need removal. We recommend extraction when a wisdom tooth is causing symptoms or is likely to cause problems in the future. An OPG X-ray or CBCT scan helps our surgeon see the tooth's position, its roots and its relationship to the nerve before advising you.",
      },
      benefits: {
        eyebrow: 'Warning Signs',
        heading: 'Signs Your Wisdom Tooth May Need Removal',
        items: [
          {
            title: 'Back-of-jaw pain or pressure',
            description: 'Persistent ache or throbbing pressure behind your molars.',
          },
          {
            title: 'Swollen or bleeding gums',
            description: 'Swollen, tender or bleeding gums around the wisdom tooth.',
          },
          {
            title: 'Difficulty opening mouth',
            description: 'Jaw stiffness or difficulty opening your mouth fully.',
          },
          {
            title: 'Bad breath or unpleasant taste',
            description: 'Caused by food and bacteria trapped around a partially erupted tooth.',
          },
          {
            title: 'Repeated infections (pericoronitis)',
            description: 'Recurring gum flare-ups around the erupting molar.',
          },
          {
            title: 'Damage to the neighbouring molar',
            description: 'Decay or pressure damage to the second molar next to it.',
          },
          {
            title: 'Crowding or cysts on X-ray',
            description: 'Hidden cysts or shifting teeth detected during dental imaging.',
          },
        ],
      },
      midCta: {
        heading: 'Wisdom tooth pain?',
        subheading: 'Get a same-day assessment and X-ray – call +91 90309 91859.',
        button: {
          label: 'Call +91 90309 91859',
          link: 'tel:+919030991859',
        },
      },
      optionsSection: {
        eyebrow: 'Extraction Methods',
        heading: 'Types of Wisdom Tooth Extraction',
        items: [
          {
            title: 'Simple extraction',
            description:
              'For wisdom teeth that have fully erupted. The tooth is loosened and removed under local anaesthesia, usually in 15 to 30 minutes.',
          },
          {
            title: 'Surgical extraction',
            description:
              'For impacted or partially erupted wisdom teeth. A small opening is made in the gum, a little bone may be removed, and the tooth is sometimes sectioned into pieces for gentle removal. The area is then stitched for faster healing.',
          },
        ],
      },
      calloutSection: {
        eyebrow: 'Why Early Care Matters',
        heading: 'Risks of Leaving a Problem Wisdom Tooth',
        content:
          'Delaying the removal of a troublesome wisdom tooth can lead to repeated infections, decay in the neighbouring molar, gum disease, cyst formation and, in some cases, damage to the jawbone. Wisdom teeth are also easier to remove in your late teens and twenties, when roots are not fully formed and healing is faster. If your dentist has advised extraction, planning it early is usually simpler and more comfortable.',
      },
      pricing: {
        eyebrow: 'Transparent Pricing',
        heading: 'Wisdom Tooth Removal Cost in Hyderabad',
        intro:
          'The wisdom tooth removal cost in Hyderabad depends on the position of the tooth and the complexity of the surgery. Here is an indicative guide per tooth:',
        rows: [
          { treatment: 'Simple wisdom tooth extraction', indiaCost: '₹2,000 – ₹4,000' },
          { treatment: 'Surgical extraction (soft-tissue impaction)', indiaCost: '₹4,000 – ₹8,000' },
          { treatment: 'Surgical extraction (bony / complex impaction)', indiaCost: '₹8,000 – ₹15,000' },
          { treatment: 'CBCT scan (if needed for nerve proximity)', indiaCost: '₹2,000 – ₹4,000' },
          { treatment: 'Conscious sedation (optional)', indiaCost: 'Priced separately' },
        ],
        disclaimer: 'Your exact quote is shared after examination and X-ray.',
      },
      steps: {
        heading: 'What to Expect on the Day',
        items: [
          {
            title: 'Assessment',
            description: 'X-ray review and explanation of the procedure.',
          },
          {
            title: 'Anaesthesia',
            description: 'The area is completely numbed; sedation is available for anxious patients.',
          },
          {
            title: 'Removal',
            description: 'The tooth is removed gently, sectioned if necessary.',
          },
          {
            title: 'Stitches',
            description: 'Dissolvable stitches may be placed.',
          },
          {
            title: 'Aftercare',
            description: 'Written instructions, medication and a review appointment.',
          },
        ],
      },
      nriSection: {
        eyebrow: 'NRI Care',
        heading: 'Wisdom Tooth Removal for NRIs',
        content:
          'If you are visiting Hyderabad, wisdom tooth removal can be done within the first few days of your trip, leaving enough time for a review before you fly. We recommend avoiding long flights for at least 48 to 72 hours after surgical extraction. Send us your X-ray in advance so our surgeon can plan the procedure and confirm the timing.',
      },
      candidateSection: {
        eyebrow: 'Aftercare & Healing',
        heading: 'Recovery After Wisdom Tooth Extraction',
        content:
          'Most patients return to work or study within 1 to 3 days. Mild swelling and discomfort are normal for the first few days and are managed with prescribed medication and cold compresses.\n• Bite on the gauze for 30–45 minutes after surgery.\n• Avoid spitting, using straws or smoking for at least 48 hours.\n• Eat soft, cool foods for the first day or two.\n• Rinse gently with warm salt water from the next day.\n• Take medicines exactly as prescribed.',
      },
      whyChoose: {
        heading: 'Why Choose Atidi NRI Care?',
        items: [
          { title: 'Extractions performed by an MDS oral and maxillofacial surgeon.' },
          { title: 'CBCT assessment for impacted teeth close to the nerve.' },
          { title: 'Minimally invasive techniques for less swelling and faster healing.' },
          { title: 'Sedation options for anxious patients.' },
          { title: 'Same-day appointments for wisdom tooth pain.' },
        ],
      },
      faqs: [
        {
          q: 'Is wisdom tooth extraction painful?',
          a: 'The procedure is done under local anaesthesia, so you will not feel pain. Some discomfort afterwards is normal and controlled with medication.',
        },
        {
          q: 'How long does recovery take?',
          a: 'Most people feel better in 3 to 5 days. Complete gum healing takes a few weeks.',
        },
        {
          q: 'What is a dry socket?',
          a: 'A dry socket occurs when the blood clot is lost from the extraction site. Following aftercare instructions greatly reduces the risk, and it is easily treated if it occurs.',
        },
        {
          q: 'Can all four wisdom teeth be removed at once?',
          a: 'Yes, in suitable cases. Your surgeon will advise based on your X-ray, health and preference.',
        },
      ],
      closing: {
        heading: 'Book Your Wisdom Tooth Consultation',
        subheading:
          'Do not ignore wisdom tooth pain. Get it checked by our oral surgeon and receive a clear plan and cost.',
        button: {
          label: 'Book Wisdom Tooth Removal',
          link: '/consultation?type=wisdom-tooth',
        },
        whatsappLabel: 'WhatsApp +91 90309 91859',
      },
    },
  },

  'pediatric-dentistry-hyderabad': {
    slug: 'pediatric-dentistry-hyderabad',
    aliases: ['pediatric-dentistry', 'kids-dentist', 'pediatric-dentistry-hyderabad'],
    seo: {
      title: 'Pediatric Dentist in Hyderabad | Kids Dental Care | Atidi',
      description:
        'Gentle pediatric dentist in Hyderabad for babies, kids and teens. Check-ups, fluoride, sealants, fillings and habit correction in a child-friendly clinic.',
      keywords:
        "pediatric dentist in hyderabad, kids dentist hyderabad, child dental care hyderabad, children's dentist near me, pedodontist hyderabad",
      canonical: '/pediatric-dentistry-hyderabad',
    },
    data: {
      hero: {
        eyebrow: 'Kids & Teen Dental Care · Hyderabad',
        headline: 'Pediatric Dentist in Hyderabad – Gentle, Fun Dental Care for Children',
        subheadline:
          'Gentle MDS pediatric dentist in Hyderabad for babies, kids, and teens — check-ups, fluoride, sealants, fillings, and habit correction in a child-friendly clinic.',
        ctaPrimary: {
          label: "Book Your Child's Check-up",
          link: '/consultation?type=pediatric',
        },
        ctaSecondary: {
          label: "Talk to Our Kids' Dentist",
          link: 'tel:+919030991859',
        },
      },
      intro: {
        eyebrow: 'Pedodontics Specialist',
        heading: 'Calm, positive dental visits for kids and parents alike.',
        content:
          "A child's first dental experiences shape how they feel about dentists for the rest of their life. That is why children need a dentist who is not only skilled but patient, playful and reassuring. At Atidi NRI Care, our pediatric dentist in Hyderabad (pedodontist) specialises in treating babies, children and teenagers, using child-friendly techniques that make every visit calm and positive – for kids and for parents.",
      },
      overview: {
        heading: 'Why See a Pediatric Dentist?',
        content:
          "Children's teeth, jaws and behaviour are different from adults'. A pediatric dentist completes additional specialist training in children's oral development, preventive care, managing anxious children and treating young patients with special needs. Milk teeth may fall out eventually, but they hold space for permanent teeth, help with speech and chewing, and affect your child's overall health. Untreated decay in milk teeth can cause pain, infection and problems with the permanent teeth underneath.\nWhen Should My Child First Visit the Dentist? We recommend a first dental visit when the first tooth appears, or by the first birthday at the latest. Early visits help us spot problems early, guide parents on brushing and feeding habits, and let children get familiar with the clinic before they ever need treatment. After that, check-ups every six months keep small issues from becoming big ones.",
      },
      benefits: {
        eyebrow: "Children's Services",
        heading: 'Pediatric Dental Services We Offer',
        items: [
          {
            title: 'Dental check-ups and cleaning',
            description: 'Gentle examinations and child-friendly polishing.',
          },
          {
            title: 'Fluoride application',
            description: 'Strengthens enamel and helps prevent cavities.',
          },
          {
            title: 'Pit and fissure sealants',
            description: 'Protective coatings for the grooves of back teeth.',
          },
          {
            title: 'Tooth-coloured fillings',
            description: 'For cavities in milk and permanent teeth.',
          },
          {
            title: 'Pulpotomy and pulpectomy',
            description: 'Root canal treatment for milk teeth to save them.',
          },
          {
            title: 'Stainless steel and zirconia crowns',
            description: 'For badly decayed milk teeth.',
          },
          {
            title: 'Space maintainers',
            description: 'Hold space when a milk tooth is lost early.',
          },
          {
            title: 'Habit-breaking appliances',
            description: 'For thumb sucking, tongue thrusting and mouth breathing.',
          },
          {
            title: 'Early orthodontic assessment',
            description: 'Guiding jaw growth and tooth alignment.',
          },
          {
            title: 'Dental trauma care',
            description: 'Urgent treatment for chipped or knocked-out teeth.',
          },
        ],
      },
      midCta: {
        heading: "Book your child's first dental visit.",
        subheading: 'Gentle, playful check-ups with our MDS pedodontist – call +91 90309 91859.',
        button: {
          label: 'Call +91 90309 91859',
          link: 'tel:+919030991859',
        },
      },
      calloutSection: {
        eyebrow: 'Child-Friendly Approach',
        heading: 'Making Dental Visits Fun, Not Fearful',
        content:
          'Our pediatric team uses proven behaviour-management techniques like "tell-show-do", where we explain each instrument in simple words, show how it works, and only then use it. Children are praised and rewarded for every step. We use kid-friendly language, take short breaks when needed, and keep parents involved. For very young or anxious children needing extensive treatment, safe sedation options are available after careful assessment.',
      },
      pricing: {
        eyebrow: 'Transparent Pricing',
        heading: 'Pediatric Dental Treatment Cost in Hyderabad',
        intro: 'Clear, family-friendly pricing for preventive and restorative children’s dental care:',
        rows: [
          { treatment: 'Child dental check-up and consultation', indiaCost: '₹300 – ₹700' },
          { treatment: 'Fluoride application', indiaCost: '₹800 – ₹2,000' },
          { treatment: 'Pit and fissure sealants (per tooth)', indiaCost: '₹800 – ₹1,500' },
          { treatment: 'Tooth-coloured filling (per tooth)', indiaCost: '₹1,000 – ₹2,500' },
          { treatment: 'Pulpectomy / pulpotomy (milk tooth)', indiaCost: '₹2,500 – ₹5,000' },
          { treatment: 'Pediatric crown (depending on type)', indiaCost: '₹2,500 – ₹8,000' },
        ],
        disclaimer: "Exact costs are confirmed after your child's examination.",
      },
      steps: {
        heading: 'Tips for Parents',
        items: [
          {
            title: 'Clean gums early',
            description: "Start cleaning your baby's gums with a soft cloth even before teeth appear.",
          },
          {
            title: 'Use the right toothpaste amount',
            description:
              'Use a rice-grain smear of fluoride toothpaste for children under 3 and a pea-sized amount from age 3.',
          },
          {
            title: 'Avoid bedtime milk bottles',
            description: 'Avoid putting babies to bed with a milk bottle.',
          },
          {
            title: 'Limit sticky sweets & juices',
            description: 'Limit sticky sweets, juices and frequent snacking.',
          },
          {
            title: 'Supervise brushing',
            description: 'Supervise brushing until about age 7 or 8.',
          },
        ],
      },
      nriSection: {
        eyebrow: 'NRI Families',
        heading: 'Pediatric Dental Care for NRI Families',
        content:
          "Many NRI families visit Hyderabad during school holidays. This is a great opportunity for a thorough check-up, cleaning, fluoride and sealants for your children, and to complete any pending fillings. We schedule children's appointments in the morning when they are most relaxed, and share reports you can take back to your family dentist abroad.",
      },
      candidateSection: {
        eyebrow: 'What To Watch For',
        heading: 'Common Dental Problems in Children',
        content:
          "Early childhood cavities, often caused by frequent milk feeds at night, sugary snacks and juices, are the most common problem we see. Other concerns include crowding, early loss of milk teeth, thumb sucking that affects tooth position, mouth breathing, grinding during sleep and injuries from falls or sports. Most of these are easier and less expensive to manage when caught early. Regular six-monthly check-ups let our pediatric dentist track your child's development and step in at the right time, often with simple preventive measures instead of treatment.",
      },
      whyChoose: {
        heading: 'Why Choose Atidi NRI Care for Your Child?',
        items: [
          { title: 'A qualified pediatric dentist (MDS – Pedodontics).' },
          { title: 'Child-friendly environment and gentle approach.' },
          { title: 'Focus on prevention to avoid future treatment.' },
          { title: 'Strict sterilisation and safety standards.' },
          { title: 'Parents welcome in the treatment room.' },
        ],
      },
      faqs: [
        {
          q: 'Are dental X-rays safe for children?',
          a: 'Yes. We use digital X-rays with very low radiation and take them only when necessary.',
        },
        {
          q: 'My child is scared of the dentist. What should I do?',
          a: 'Tell our team in advance. We take extra time, use gentle explanations, and build trust visit by visit.',
        },
        {
          q: 'Do cavities in milk teeth need treatment?',
          a: 'Yes. Untreated decay can cause pain, infection and damage to the permanent teeth developing underneath.',
        },
        {
          q: 'When should my child get braces?',
          a: 'We recommend an orthodontic assessment around age 7. Early intervention can make later treatment simpler.',
        },
      ],
      closing: {
        heading: "Book Your Child's Dental Visit",
        subheading:
          'Give your child a healthy smile and a positive dental experience from the start.',
        button: {
          label: 'Book a Pediatric Dental Appointment',
          link: '/consultation?type=pediatric',
        },
        whatsappLabel: 'WhatsApp +91 90309 91859',
      },
    },
  },

  'emergency-dental-care-hyderabad': {
    slug: 'emergency-dental-care-hyderabad',
    aliases: ['emergency-dental-care', 'emergency-dentist', 'emergency-dental-care-hyderabad'],
    seo: {
      title: 'Emergency Dentist in Hyderabad | Same-Day Care | Atidi',
      description:
        'Emergency dentist in Hyderabad for severe toothache, broken teeth, swelling and dental injuries. Same-day appointments and fast pain relief. Call now.',
      keywords:
        'emergency dentist in hyderabad, emergency dental care hyderabad, toothache treatment hyderabad, broken tooth repair hyderabad, same day dentist hyderabad, 24 hour dentist hyderabad',
      canonical: '/emergency-dental-care-hyderabad',
    },
    data: {
      hero: {
        eyebrow: 'Urgent Dental Care · Hyderabad',
        headline: 'Emergency Dentist in Hyderabad – Same-Day Care When You Need It Most',
        subheadline:
          'Same-day appointments for severe toothache, broken teeth, swelling, and dental injuries — fast pain relief and specialist treatment.',
        ctaPrimary: {
          label: 'Call Now for an Emergency Appointment: +91 90309 91859',
          link: 'tel:+919030991859',
        },
        ctaSecondary: {
          label: 'WhatsApp a Photo of Your Problem',
          link: 'https://wa.me/919030991859',
        },
      },
      intro: {
        eyebrow: 'Same-Day Pain Relief',
        heading: 'Immediate care that treats the cause, not just the symptoms.',
        content:
          'Dental emergencies rarely happen at a convenient time. A sudden toothache, a broken tooth during dinner, a swollen face or a sports injury can leave you in severe pain and unsure what to do. At Atidi NRI Care, our emergency dentist in Hyderabad offers same-day appointments to relieve pain quickly, protect your teeth and treat the cause – not just the symptoms. Call us and our team will guide you on what to do while you are on your way.',
      },
      overview: {
        heading: 'Important Medical Safety Notice',
        content:
          'Important: if you have facial swelling that is spreading towards your eye or neck, difficulty breathing or swallowing, uncontrolled bleeding, or a head injury, go to the nearest hospital emergency department or call 108 immediately.',
      },
      benefits: {
        eyebrow: 'Urgent Conditions',
        heading: 'Common Dental Emergencies We Treat',
        items: [
          {
            title: 'Severe toothache',
            description: 'Often caused by deep decay or infection reaching the nerve.',
          },
          {
            title: 'Broken, chipped or cracked teeth',
            description: 'From biting hard food, accidents or falls.',
          },
          {
            title: 'Knocked-out tooth',
            description: 'A true emergency – quick treatment can save the tooth.',
          },
          {
            title: 'Dental abscess and swelling',
            description: 'A bacterial infection that needs prompt care.',
          },
          {
            title: 'Lost filling or crown',
            description: 'Leaving the tooth sensitive and vulnerable.',
          },
          {
            title: 'Wisdom tooth pain and gum swelling',
            description: 'Acute flare-ups and infections around erupting molars.',
          },
          {
            title: 'Bleeding after extraction',
            description: 'Post-extraction bleeding that does not stop with gauze pressure.',
          },
          {
            title: 'Broken dentures, braces wires or appliances',
            description: 'Appliances causing sharp irritation or injury inside the mouth.',
          },
        ],
      },
      midCta: {
        heading: 'In pain right now?',
        subheading: 'Call +91 90309 91859 – we keep slots open every day for dental emergencies.',
        button: {
          label: 'Call +91 90309 91859',
          link: 'tel:+919030991859',
        },
      },
      optionsSection: {
        eyebrow: 'First-Aid Steps',
        heading: 'What to Do Before You Reach the Clinic',
        items: [
          {
            title: 'Severe toothache',
            description:
              'Rinse with warm salt water, gently floss to remove trapped food and take an over-the-counter painkiller as directed on the pack. Do not place aspirin directly on the gum.',
          },
          {
            title: 'Knocked-out permanent tooth',
            description:
              'Pick it up by the crown, not the root. If dirty, rinse briefly with milk or saline. Try to place it back in its socket, or keep it in milk or inside your cheek. Reach us within 30 to 60 minutes for the best chance of saving it.',
          },
          {
            title: 'Broken tooth',
            description:
              'Rinse your mouth, save any broken pieces and apply a cold compress to reduce swelling.',
          },
          {
            title: 'Swelling',
            description:
              'Apply a cold compress on the outside of your face. Do not apply heat. Seek care quickly, as infections can spread.',
          },
        ],
      },
      pricing: {
        eyebrow: 'Transparent Pricing',
        heading: 'Emergency Dental Care Cost in Hyderabad',
        intro: 'Clear, upfront emergency pricing before any treatment begins:',
        rows: [
          { treatment: 'Emergency consultation and X-ray', indiaCost: '₹500 – ₹1,500' },
          { treatment: 'Emergency pain relief / pulp opening', indiaCost: '₹1,500 – ₹3,000' },
          { treatment: 'Temporary filling or crown re-cementation', indiaCost: '₹500 – ₹2,000' },
          { treatment: 'Tooth splinting after injury', indiaCost: '₹2,000 – ₹5,000' },
        ],
        disclaimer:
          'Definitive treatment such as root canals, crowns or extractions is quoted separately after assessment.',
      },
      steps: {
        heading: 'How We Treat Dental Emergencies',
        items: [
          {
            title: 'Rapid assessment',
            description: 'Examination and digital X-ray to find the cause.',
          },
          {
            title: 'Pain relief',
            description: 'Local anaesthesia and immediate relief measures.',
          },
          {
            title: 'Treatment',
            description:
              'Depending on the cause – draining an abscess, starting root canal treatment, repairing or splinting a broken tooth, re-cementing a crown or removing a severely damaged tooth.',
          },
          {
            title: 'Follow-up plan',
            description: 'A clear plan for any further treatment needed, with costs.',
          },
        ],
      },
      nriSection: {
        eyebrow: 'NRI & Travellers',
        heading: 'Dental Emergencies While Visiting Hyderabad',
        content:
          'A dental problem during a family visit or holiday can disrupt your entire trip. NRIs and travellers can contact us on WhatsApp with a photo and description of the problem. We will advise you immediately and arrange the earliest available appointment. Where possible, we complete definitive treatment before your return flight, or provide a stable temporary solution with a written report for your dentist abroad.',
      },
      candidateSection: {
        eyebrow: 'Prevention Tips',
        heading: 'How to Prevent Dental Emergencies',
        content:
          '• Visit your dentist every six months to catch problems early.\n• Wear a mouthguard during contact sports.\n• Avoid chewing ice, hard candy and using teeth to open packaging.\n• Do not ignore mild toothaches or sensitivity – they rarely go away on their own.\n• Replace old, cracked fillings before they fail.',
      },
      whyChoose: {
        heading: 'Why Choose Atidi NRI Care for Emergency Dental Care?',
        items: [
          { title: 'Same-day emergency appointments.' },
          { title: 'Specialist team on hand for root canals, oral surgery and trauma.' },
          { title: 'Digital X-rays for immediate diagnosis.' },
          { title: 'Calm, reassuring care for anxious patients and children.' },
          { title: 'Clear costs before treatment begins.' },
        ],
      },
      faqs: [
        {
          q: 'Do you see patients without an appointment in an emergency?',
          a: 'Yes. Call ahead so we can prepare, but we always make room for genuine dental emergencies during clinic hours.',
        },
        {
          q: 'What counts as a dental emergency?',
          a: 'Severe pain, swelling, bleeding that will not stop, a knocked-out or broken tooth, and injuries to the mouth all need urgent care.',
        },
        {
          q: 'Should I go to a hospital or a dentist for tooth pain?',
          a: 'For tooth pain, a dentist can diagnose and treat the cause. Go to a hospital if you have spreading facial swelling, fever with difficulty swallowing or breathing, or a head injury.',
        },
        {
          q: 'Can a knocked-out tooth be saved?',
          a: 'Often yes, if it is replanted or stored in milk and you reach a dentist within an hour.',
        },
      ],
      closing: {
        heading: 'Get Emergency Dental Help Now',
        subheading:
          'Do not wait in pain. Call our emergency line or WhatsApp us now for same-day dental care in Hyderabad. Visit us at Jubilee Hills, Hyderabad, Telangana 500033.',
        button: {
          label: 'Emergency Dental Appointment',
          link: '/consultation?type=emergency',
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
  const normalized = slug.replace(/^\/+|\/+$/g, '').toLowerCase().trim()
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
