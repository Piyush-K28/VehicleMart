
'use client';
import { ChevronRight } from 'lucide-react';

interface BlogPost {
  date: string;
  month: string;
  title: string;
  excerpt: string;
  image: string;
  tag: string;
}

export default function BlogSection() {
  const blogPosts: BlogPost[] = [
    {
      date: '28',
      month: 'Apr',
      title: 'Lorem Ipsum is simply dummy text',
      excerpt: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
      image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=400&h=300&fit=crop',
      tag: 'NEWS',
    },
    {
      date: '28',
      month: 'Apr',
      title: 'Lorem Ipsum is simply dummy text',
      excerpt: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
      image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=400&h=300&fit=crop',
      tag: 'NEWS',
    },
    {
      date: '28',
      month: 'Apr',
      title: 'Lorem Ipsum is simply dummy text',
      excerpt: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
      image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=400&h=300&fit=crop',
      tag: 'NEWS',
    },
    {
      date: '28',
      month: 'Apr',
      title: 'Lorem Ipsum is simply dummy text',
      excerpt: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
      image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=400&h=300&fit=crop',
      tag: 'NEWS',
    },
  ];

  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
      
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Latest <span className="text-yellow-500">Blog</span>
          </h2>
          <button className="text-gray-600 hover:text-yellow-500 transition-colors flex items-center gap-2 text-sm font-semibold">
            See All
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {blogPosts.map((post, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
            >
           
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <span className="absolute top-3 right-3 bg-gray-900 text-white text-xs font-bold px-3 py-1 rounded">
                  {post.tag}
                </span>
              </div>

              <div className="p-5">
     
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex flex-col items-center">
                    <span className="text-2xl font-bold text-yellow-500">
                      {post.date}
                    </span>
                    <span className="text-xs text-gray-500 uppercase">
                      {post.month}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 text-base leading-tight">
                      {post.title}
                    </h3>
                  </div>
                </div>

               
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {post.excerpt}
                </p>

               
                <button className="text-yellow-500 hover:text-yellow-600 font-semibold text-sm flex items-center gap-1 transition-colors">
                  Read more
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}