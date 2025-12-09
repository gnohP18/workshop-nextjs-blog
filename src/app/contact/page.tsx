import ContactForm from "@/components/ContactForm";

export default function Contact() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Contact Us</h1>
          <p className="text-lg text-gray-600 leading-relaxed">
             Duis ex ad cupidatat tempor Excepteur cillum cupidatat fugiat nostrud cupidatat dolor sunt sint sit nisi est eu exercitation incididunt adipisicing veniam velit id fugiat enim mollit amet anim veniam dolor dolor irure velit commodo cillum sit nulla ullamco.
          </p>
        </div>

        <div className="row">
           <div className="col-12">
               <h3 className="text-2xl font-bold mb-8">Say Hello.</h3>
               <ContactForm />
           </div>
        </div>
      </div>
    </section>
  );
}
