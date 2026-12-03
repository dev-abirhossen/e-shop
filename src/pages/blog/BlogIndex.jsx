import React from 'react'
import BlogSidebar from '../../components/sections/blog/BlogSidebar'
import Breadcrumb from '../../components/common/Breadcrumb'
import BlogContent from '../../components/sections/blog/BlogContent'
import BlogComments from '../../components/sections/blog/BlogComments'
import Container from '../../components/common/Container'
import BlogCard from '../../components/common/BlogCard'
import techTalkData from '../../dummyData/techTalkData'
import { FaArrowRight } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const BlogIndex = () => {
  return (
    <>
      <Breadcrumb pageName={"Blog"} />
      <Container>
        <div className="grid grid-cols-[440px_auto] gap-15 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-4">
            <BlogSidebar />
          </div>
          <div className="min-w-0 lg:col-span-8">
            <BlogContent />
            <BlogComments />
          </div>
        </div>
        <section className="mt-12 font-Montserrat">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-bold text-[#303030] md:text-2xl">Related Articles</h2>
            <Link
              className="flex items-center gap-1.5 text-xs font-medium text-[#FF624C] hover:underline md:text-sm"
              to="/blog"
            >
              View All
              <FaArrowRight aria-hidden="true" className="h-3 w-3" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {techTalkData.articles.slice(0, 3).map((article) => (
              <BlogCard article={article} key={article.id} />
            ))}
          </div>
        </section>
      </Container>
    </>
  )
}

export default BlogIndex