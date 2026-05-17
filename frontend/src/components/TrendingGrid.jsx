import React from 'react';

const TrendingGrid = () => {
  return (
    <section className="px-container-margin-mobile md:px-container-margin-desktop">
      <h2 className="font-headline-xl text-headline-xl text-on-surface mb-6">Trending Now</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter-x h-auto md:h-[400px]">
        
        {/* Large Featured Trending */}
        <div className="md:col-span-2 md:row-span-2 relative rounded-[16px] overflow-hidden group cursor-pointer aspect-video md:aspect-auto h-[250px] md:h-full">
          <img 
            alt="Trending Movie" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHDOP1FXOtXwds2FPO08bvA0nJPSQJtOZibeY5fZROaaKhICD087yYis9zUULOjRgyALB4-HnE4t0pFxzwssJ_3qjnYKbHGRh4Al-jhIQmSBgvTafWGw0ptqXI4HXgudF7XfpfNxO8z8xpylJj2QxsSqYXCBhxwJfwPRhVnMF9DUSBIQwrGBBINUAmoksD21jYKOUPlH08xbFuZX20NDHwOm1nmKgjP2rF3mPlVdHxMrUJGS2TIb60vbwfZYnulqELq6LrU-1roChE" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-6 w-full">
            <span className="inline-block px-2 py-1 bg-primary-container text-white font-label-sm text-[10px] rounded mb-2 font-bold uppercase">#1 in Movies Today</span>
            <h3 className="font-headline-xl text-headline-xl text-white mb-2">Velocity Rush</h3>
            <p className="font-body-md text-body-md text-secondary hidden md:block line-clamp-2">High-stakes underground racing meets corporate espionage in this breathless action thriller.</p>
          </div>
        </div>
        
        {/* Smaller Trending 1 */}
        <div className="relative rounded-[16px] overflow-hidden group cursor-pointer aspect-video md:aspect-auto h-[150px] md:h-full">
          <img 
            alt="Trending Movie" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJpKNIaKfwNJG0T228XC6wowo0Z7VancdKbjB6D6knnNw3HrBSHUesMdUgWdlylxeU3B8zEiQz1AfVwiUVHJ5HUX1u2WDh_6ITG-YXTWEy5lRC1CUqJjP8j5CIJeqsbD4E3PAdjz3l8XbqAu4jZ5fow9cZY_SavXZFTqpKmqb8XrZOvb8nJSfwxzg4LVW1WKYbK8Txnbc5WYXm8rjo_o4z_mv4dBe_-u_u2fKTx-iPEauo0bqMySltPtUokm2f61rxK5qgqVqkYRm_" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-4 w-full">
            <h3 className="font-headline-md text-[18px] text-white">The Silent Witness</h3>
          </div>
        </div>
        
        {/* Smaller Trending 2 */}
        <div className="relative rounded-[16px] overflow-hidden group cursor-pointer aspect-video md:aspect-auto h-[150px] md:h-full">
          <img 
            alt="Trending Movie" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWVZwcW-XPkbGbLzA0Q3MDSlIkb6yCnULLOWxj6rJPyQNqG2JqMQtNhC7KJm0cC7ZLV1-wP73izsSVya0rO1y5AvJ22AorQKvw9mI1LiPIOGZ_OmgbbFOKSfyH1XuuFwAjzgfcx6nFgCIHV3lxXZN8g-TXOwEU7KUrPi93czaIfh3kxQ-5wmGBLM6AjBzCXxiwpZ4CN_5Nl1kO3y-spKxWBpxxLSGxj26b1XdXcMWdSAg2TOhtnpvrAROueC6DVlFDct06O7sPwY1q" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-4 w-full">
            <h3 className="font-headline-md text-[18px] text-white">Fluid Dynamics</h3>
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default TrendingGrid;
