const ProjectsCTA = () => {
    return (
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Support Our Work?</h2>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Join us in creating meaningful change through our projects
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="/donate" 
              className="bg-blue-600 text-white px-8 py-4 rounded-full font-bold hover:bg-blue-700 transition duration-300 shadow-lg hover:shadow-xl"
            >
              Donate Now
            </a>
            <a 
              href="/volunteer" 
              className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold border-2 border-blue-600 hover:bg-blue-50 transition duration-300 shadow-lg hover:shadow-xl"
            >
              Volunteer
            </a>
          </div>
        </div>
      </section>
    );
  };
  
  export default ProjectsCTA;