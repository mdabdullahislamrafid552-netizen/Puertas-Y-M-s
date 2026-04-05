import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Projects() {
  const projectImages = [
    "https://instagram.fdac2-1.fna.fbcdn.net/v/t51.82787-15/657765426_18084572024359125_8062630681926159222_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=109&ig_cache_key=Mzg2NjAwNTIyOTI0NjczODcyMg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjg5OXg1MDUuc2RyLkMzIn0%3D&_nc_ohc=iAE883g3El8Q7kNvwHem2Sf&_nc_oc=Adrvpy67jrKnqVPuE-lYfo58ScipKZ94Y0dE52kiE7_6gyS9LerCsmzzD8fSc1Pksjo&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=s5VAx2R8Mi9UWq031Jd5bQ&_nc_ss=7a32e&oh=00_Af0hJ2EIKcM7r2b-VMAeRaIpN2ljCZcWM_KLz7UXsHsrpw&oe=69D7F73E",
    "https://instagram.fdac2-1.fna.fbcdn.net/v/t51.82787-15/628070062_18078590852359125_5490025008068874672_n.jpg?stp=dst-jpg_e35_p1080x1080_sh0.08_tt6&_nc_cat=100&ig_cache_key=MzgyNjA4ODcyNDIxNjY1NDczOTE4MDc4NTkwODQ5MzU5MTI1.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjI0MTJ4NDI4NC5zZHIuQzMifQ%3D%3D&_nc_ohc=LFCHMaPHJQMQ7kNvwEGSbOX&_nc_oc=AdrKsJAymAf5j7wfqrOvT0kKg1NznFD-N5bGfKZxkdysFcAgcEwIi9UGTCciNo-4r28&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=s5VAx2R8Mi9UWq031Jd5bQ&_nc_ss=7a32e&oh=00_Af0iZbPsQtfPqP63zCrIk8AM6EHcTDafWfj_8PGN5mVyDw&oe=69D81AE2",
    "https://instagram.fdac2-1.fna.fbcdn.net/v/t51.82787-15/622822393_18077565944359125_7778393001476385866_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=110&ig_cache_key=MzgxODU2ODc0NDc0Njk3MTg4NDE4MDc3NTY1OTQxMzU5MTI1.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjExNTJ4MjA0OC5zZHIuQzMifQ%3D%3D&_nc_ohc=rTNgapzR_N8Q7kNvwH1BaiC&_nc_oc=AdpMsX4NqZ4Rupv1K1-jpU3ZqOoWJ8EalIBn6844qNb2tVXKDzU4hMO3i4GgPCdBY0U&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=s5VAx2R8Mi9UWq031Jd5bQ&_nc_ss=7a32e&oh=00_Af1qnfds-4947MfcHXgqsz3Lf6_7Feig6AL3Z0_EAnUncA&oe=69D7FC22",
    "https://instagram.fdac2-1.fna.fbcdn.net/v/t51.82787-15/615494447_18076177010359125_489407086524740389_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=111&ig_cache_key=MzgwODU1Nzk2MzA0MTExNDYwMA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjgzNXg4MzUuc2RyLkMzIn0%3D&_nc_ohc=mTy9xVzPPXYQ7kNvwFL5OgE&_nc_oc=AdqRItwY3ica81VYHTU5nJO9WuyWnYfBpox3y4NcAYvKtpM_9wpnigJ7Fr9KZgeE-to&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=s5VAx2R8Mi9UWq031Jd5bQ&_nc_ss=7a32e&oh=00_Af1uj0dwlNlNyGB_nCCiMD0ocSMGF3RDQYPRF6B0s59TqQ&oe=69D808AD",
    "https://instagram.fdac2-2.fna.fbcdn.net/v/t51.82787-15/588971766_18072398489359125_3282462404121373538_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=103&ig_cache_key=Mzc3OTYwNDY3ODQ3NzU3MzAzOQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEyMzR4NjQ3LnNkci5DMyJ9&_nc_ohc=tEJrrVSisucQ7kNvwF1nZT1&_nc_oc=AdqkgpjLb5yfwKMypQyYAY1eRgWKjQLiw0lm6aXpQx9scA5y2B9BoQ6mjPO4xesUmRA&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-2.fna&_nc_gid=s5VAx2R8Mi9UWq031Jd5bQ&_nc_ss=7a32e&oh=00_Af1LsW4bHdIDBWU3pINL8CCTDltkBzxisxUskag3n-KXVA&oe=69D817EE",
    "https://instagram.fdac2-2.fna.fbcdn.net/v/t51.82787-15/590367041_18072398852359125_6219061458852138890_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=102&ig_cache_key=Mzc3OTYwNzA5ODA3OTI1NTgzMA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTA4MC5zZHIuQzMifQ%3D%3D&_nc_ohc=SSAYdX_oGacQ7kNvwEh3W6U&_nc_oc=Adrr5jAsDnObxl-zQ_PAj6kI6RZkfCVpVlcZRXOR91e7LF3RMzlImmi7UcGDFkSe74M&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-2.fna&_nc_gid=s5VAx2R8Mi9UWq031Jd5bQ&_nc_ss=7a32e&oh=00_Af0O14ER3wT59CuWL7QF90ntvvEuKxQ4d3mOU32165ULjg&oe=69D7FD68",
    "https://instagram.fdac2-1.fna.fbcdn.net/v/t51.82787-15/588902572_18072394535359125_8277438104244151486_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=108&ig_cache_key=Mzc3OTU3NjA0MDcwOTI4NDYxMA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0MTB4NzM4LnNkci5DMyJ9&_nc_ohc=D3TeVewZYMoQ7kNvwHHHlEu&_nc_oc=AdoosC06ciU7qnHX6qBI_fwtn61Na7DXCXFuX-mD-mnWB9CIhuu_Toa32b1flWUV6K8&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=NEWHjrMp8XesRGHksVgccw&_nc_ss=7a32e&oh=00_Af3hs2v9Nw_9AShpRBQJ-kS9oRIZWBUVYehF-Ch8tlJ9aw&oe=69D7FA01",
    "https://instagram.fdac2-1.fna.fbcdn.net/v/t51.75761-15/478433488_18042481196359125_8400239139246330315_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=100&ig_cache_key=MzU2NTA4NTIzMTg1NjI1OTY0MA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTM2OC5zZHIuQzMifQ%3D%3D&_nc_ohc=XLSt4wSk_FYQ7kNvwEljr3t&_nc_oc=AdokJ5_4qQWMQjBORVejYLd5kzl4j6j1FJewvn8u0lndfmOtuxKTsgqumXHp31j594A&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=NEWHjrMp8XesRGHksVgccw&_nc_ss=7a32e&oh=00_Af1ejrj7cKDn2L6w5bUky8OQjdDD48JSvgtJqp7PO1AC8w&oe=69D802B8",
    "https://instagram.fdac2-2.fna.fbcdn.net/v/t51.82787-15/627877551_18342375682232567_9102858083094642369_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=106&ig_cache_key=MzQwMjc4MDYyNDk1NTAxMzUyOQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTA4MC5zZHIuQzMifQ%3D%3D&_nc_ohc=ynnIrOwPhc4Q7kNvwFWxEC8&_nc_oc=AdpHoWdQUASHY3mK2w1njEa4JKtsiLWVM9p2W3m8xoTQ_9yP-DmqgDTzm_NW6CMa6ls&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-2.fna&_nc_gid=NEWHjrMp8XesRGHksVgccw&_nc_ss=7a32e&oh=00_Af3O4sq7L6DFuNyUlYOga79WpTVU9ZuntxSQwWj7X1243A&oe=69D7F318",
    "https://instagram.fdac2-2.fna.fbcdn.net/v/t51.75761-15/474661909_18040598867359125_3464932587366839653_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=107&ig_cache_key=MzU1MTI3MzIxNjA5NTYzNzM4NA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEyNzd4MTI3Ny5zZHIuQzMifQ%3D%3D&_nc_ohc=EupP5wlr3LIQ7kNvwH9X8WR&_nc_oc=AdoArDUVscbRoAkJ-xyVdoNEVfTbt5j4NZsVif53GDi26Fq2lqhJYCzRpWa_oQeXTwA&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-2.fna&_nc_gid=NEWHjrMp8XesRGHksVgccw&_nc_ss=7a32e&oh=00_Af1BL2BxI3BsydbkdkrKPe-ONTUdqZlkaKkDZX2RaepIrQ&oe=69D7ECE9",
    "https://instagram.fdac2-1.fna.fbcdn.net/v/t51.82787-15/620865778_17904618387185534_4422829635797024195_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=100&ig_cache_key=MzM3OTQ1NjMzNzUxNDY1Nzk3Nw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTA4MC5zZHIuQzMifQ%3D%3D&_nc_ohc=9oAmFAM5V6gQ7kNvwEK3sE8&_nc_oc=AdrPvin2nuprHTOf7-QkKjQcU4wqvK_I_-i-5jdjuuIKkFvMETa-shIu7tEK_AFrDp4&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=nc-X0KWvKWFooupvZhX44A&_nc_ss=7a32e&oh=00_Af3OieIDYxhOrFp2DcHofbpWWIOTiskiMao65d3g_8Nekg&oe=69D7EB53",
    "https://instagram.fdac2-2.fna.fbcdn.net/v/t39.30808-6/375742540_17985389816359125_5417677818160489671_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=101&ig_cache_key=MzE4NDg1NTkxODY1NDcwMDI3Mw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjg1NXg5NTIuc2RyLkMzIn0%3D&_nc_ohc=wYNRX53TiQEQ7kNvwGXwVYQ&_nc_oc=Adq_NllCwnCBSCdiyhet1BISz0Ycn9A64FestL9B1XDRGhnNY9skqUBcJTzlp1Iv5LE&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-2.fna&_nc_gid=nc-X0KWvKWFooupvZhX44A&_nc_ss=7a32e&oh=00_Af36Kj5ismvQ8NyTRJ9kVbS8YxLhhTffvTTqRSmEmEalug&oe=69D7EF64",
    "https://instagram.fdac2-1.fna.fbcdn.net/v/t39.30808-6/375753297_17985389366359125_846470965527559723_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=110&ig_cache_key=MzE4NDg1MzUwODg1OTE0OTcyMg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjk1OXgxMTk5LnNkci5DMyJ9&_nc_ohc=R6NgXcrzWfoQ7kNvwEvqNWZ&_nc_oc=AdqM0JuDL6RxF7Y-yXC48toWq7_cRsQbtPg7A8VSqPp54zXN8bn5cp-bWWpOUKY1Dnw&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=nc-X0KWvKWFooupvZhX44A&_nc_ss=7a32e&oh=00_Af3Ne-a-eRlqiHRK21qWf333M2fswR173KHaqK9yxgN5KQ&oe=69D8023F",
    "https://instagram.fdac2-1.fna.fbcdn.net/v/t39.30808-6/372923769_17984719796359125_2535781679803280532_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=109&ig_cache_key=MzE4MTA2MzAzODMzNjczOTIyNw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=Y_de_dwgOGgQ7kNvwHKWe34&_nc_oc=AdpDe1Kinr68ePwgipMsBZ1uiDo0_X8xIO3Ft1voy4OdDSx0PQ_FbCySZ43EYEKdSn0&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=JiF5HAPeKd3yUH76cQUs1w&_nc_ss=7a32e&oh=00_Af2AJlvyQdBf2IgwokvXHlAqS3Oe_EAdYRVU_RKWJM6vMg&oe=69D815CA"
  ];

  const locations = ['Dorado', 'Guaynabo', 'San Juan', 'Rincón', 'Ponce', 'Caguas', 'Humacao', 'Isabela', 'Fajardo', 'Bayamón', 'Carolina', 'Arecibo', 'Mayagüez', 'Aguadilla'];
  const categories = ['Puertas Pivot', 'Ventanas', 'Cristales Templados', 'Puertas de Garaje'];

  const projects = projectImages.map((img, i) => ({
    id: i,
    title: `Residencia ${locations[i % locations.length]}`,
    category: categories[i % categories.length],
    image: img
  }));

  return (
    <div className="bg-darker min-h-screen pb-32 text-white">
      {/* Header */}
      <div className="relative pt-40 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-white/10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl"
        >
          <span className="text-primary font-accent italic text-xl md:text-2xl mb-6 block">Nuestro Portafolio</span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-light uppercase tracking-tight mb-8">
            Proyectos
          </h1>
          <p className="text-xl text-gray-400 font-light max-w-2xl leading-relaxed">
            Explora nuestra galería de trabajos reales. Calidad y precisión en cada instalación a través de todo Puerto Rico.
          </p>
        </motion.div>
      </div>

      {/* Gallery Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: (index % 3) * 0.2, ease: [0.16, 1, 0.3, 1] }}
              className={`group cursor-pointer ${index % 3 === 1 ? 'md:mt-24' : ''} ${index % 3 === 2 ? 'md:mt-48' : ''}`}
            >
              <div className="aspect-[3/4] overflow-hidden mb-8 relative bg-white/5">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.5s] ease-out"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-700"></div>
              </div>
              <div>
                <span className="text-primary font-mono text-xs tracking-widest uppercase mb-4 block">{project.category}</span>
                <h3 className="text-3xl font-heading font-light tracking-tight group-hover:text-primary transition-colors duration-300">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-40 text-center border-t border-white/10 pt-20">
          <span className="text-primary font-accent italic text-2xl mb-6 block">¿Inspirado?</span>
          <h2 className="text-4xl md:text-5xl font-heading font-light uppercase tracking-wide mb-10">Hablemos de tu visión</h2>
          <Link 
            to="/contacto" 
            className="inline-flex items-center gap-4 text-sm tracking-[0.2em] uppercase font-medium text-white hover:text-primary transition-colors group"
          >
            Iniciar Proyecto <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}
