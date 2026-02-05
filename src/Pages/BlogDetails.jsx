import React from 'react'
import { Link, useSearchParams } from 'react-router-dom';
import { posts } from "/posts.json";
import formatedDate from '../formatedDate';
import HeroDetails from '../Component/BlogDetails/HeroDetails';
import Details from '../Component/BlogDetails/Details';
import MoreArticles from '../Component/BlogDetails/MoreArticles';

export default function BlogDetails() {
    const [params] = useSearchParams();
    const id = params.get("id");
    const post = posts.find(p => p.id === Number(id));
    const sections = post.content.split('## ').slice(1).map(t => {
        const parts = t.split('\n');
        return {
            head: parts[0].trim(),
            body: parts.slice(1).join('\n'),
        }
    });
    const intro = post.content.split('## ')[0].trim();

    return (<>
        <HeroDetails post={post} />
        <Details post={post} sections={sections} intro={intro} />
        <MoreArticles posts={posts} />

    </>
    )
}
