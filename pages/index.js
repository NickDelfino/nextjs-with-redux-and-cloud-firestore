import React from 'react'
import { initStore } from '../store'
import { Provider } from 'react-redux'
import Nav from '../components/Nav';
import PostList from '../components/PostList';

class Posts extends React.Component {
  render () {
    return (
        <div className='list'>
          <Nav />
          <PostList />
        </div>
    )
  }
}

export default function Page() {
  const [store] = React.useState(() => initStore());
  return <Provider store={store}><Posts /></Provider>;
}