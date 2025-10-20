// import React, { useState } from 'react';
// import {
//   Home, Link2, PlusSquare, Bell, MessageCircle, Play, FileText, 
//   Bookmark, User, Send, Star, MoreHorizontal, Heart, MessageSquare,
//   Share2, Search, X, ChevronRight
// } from 'lucide-react';

// const FullPageLayout = () => {
//   const [showAppModal, setShowAppModal] = useState(false);

//   const posts = [
//     {
//       id: 1,
//       user: 'Rotana Hotel',
//       location: 'Abu Dhabi',
//       followers: '3 Followers',
//       avatar: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=100',
//       image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600',
//       likes: 254,
//       comments: '1k',
//       shares: 200,
//       caption: 'Enjoy daily Happy Hour at Café 28 with great prices on your favorite drinks. Available from 12 PM to 5 PM',
//       hashtags: '#Enjoy daily #Happy Hour',
//       time: '1 day ago',
//       isFollowing: false,
//       featured: true
//     },
//     {
//       id: 2,
//       user: 'Rotana Hotel',
//       location: 'Abu Dhabi',
//       followers: '3 Followers',
//       avatar: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=100',
//       image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600',
//       likes: 254,
//       comments: '1k',
//       shares: 200,
//       caption: 'Enjoy daily Happy Hour at Café 28 with great prices on your favorite drinks. Available from 12 PM to 5 PM',
//       hashtags: '#Enjoy daily #Happy Hour',
//       time: '1 day ago',
//       isFollowing: true
//     }
//   ];

//   const stories = [
//     { username: 'Falmont Abu...', location: 'Dhabi', image: 'https://images.unsplash.com/photo-1540206395-68808572332f?w=150', hasStory: true },
//     { username: 'Hooper\'s Abu...', location: 'Dhabi', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150', hasStory: true },
//     { username: 'Fishman A...', location: 'Dhabi', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150', hasStory: true }
//   ];

//   const trendingItems = [
//     { name: 'Dubai Desert Safari', distance: '1.8 km', location: 'Al Whdha Mall', rating: '5.0', image: 'https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?w=100' },
//     { name: 'Balcon Bar Restaurant', distance: '1.8 km', location: 'Al Whdha Mall', rating: '5.0', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=100' },
//     { name: 'Nujum Desert Camp', distance: '1.8 km', location: 'Al Whdha Mall', rating: '5.0', image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=100' },
//     { name: 'Balcon Bar Restaurant', distance: '1.8 km', location: 'Al Whdha Mall', rating: '5.0', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=100' },
//     { name: 'Nujum Desert Camp', distance: '1.8 km', location: 'Al Whdha Mall', rating: '5.0', image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=100' },
//     { name: 'Nujum Desert Camp', distance: '1.8 km', location: 'Al Whdha Mall', rating: '5.0', image: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=100' },
//     { name: 'Balcon Bar Restaurant', distance: '1.8 km', location: 'Al Whdha Mall', rating: '5.0', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=100' }
//   ];

//   const connections = [
//     { name: 'Najm Al-Barq', avatar: 'https://i.pravatar.cc/150?u=najm' },
//     { name: 'Lina', avatar: 'https://i.pravatar.cc/150?u=lina' },
//     { name: 'Amal Zakariya', avatar: 'https://i.pravatar.cc/150?u=amal' },
//     { name: 'Khalid Ayman', avatar: 'https://i.pravatar.cc/150?u=khalid' },
//     { name: 'Muhamed Rayan', avatar: 'https://i.pravatar.cc/150?u=muhamed' },
//     { name: 'Amal Nour Bin', avatar: 'https://i.pravatar.cc/150?u=amalb' }
//   ];

//   const PostCard = ({ post }) => (
//     <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
//       <div className="flex justify-between items-center p-3">
//         <div className="flex items-center gap-3">
//           <img src={post.avatar} alt={post.user} className="w-10 h-10 rounded-lg object-cover" />
//           <div>
//             <div className="font-semibold text-sm">{post.user}</div>
//             <div className="text-xs text-gray-500">{post.location} · {post.followers}</div>
//           </div>
//         </div>
//         <div className="flex items-center gap-2">
//           {post.isFollowing ? (
//             <button className="px-4 py-1.5 text-sm font-semibold text-gray-700 bg-gray-100 rounded-md">
//               Following
//             </button>
//           ) : (
//             <button className="px-4 py-1.5 text-sm font-semibold text-white bg-blue-500 rounded-md hover:bg-blue-600">
//               Follow
//             </button>
//           )}
//           <MoreHorizontal className="w-5 h-5 cursor-pointer text-gray-600" />
//         </div>
//       </div>
      
//       {post.featured && (
//         <div className="px-3 pb-2">
//           <span className="inline-block px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded">
//             Featured
//           </span>
//         </div>
//       )}

//       <img src={post.image} alt="Post" className="w-full object-cover" />
      
//       <div className="p-3 space-y-3">
//         <div className="flex justify-between items-center">
//           <div className="flex items-center gap-4">
//             <div className="flex items-center gap-1.5 cursor-pointer group">
//               <Heart className="w-5 h-5 group-hover:text-red-500 transition-colors" />
//               <span className="text-sm font-medium">{post.likes}</span>
//             </div>
//             <div className="flex items-center gap-1.5 cursor-pointer">
//               <MessageSquare className="w-5 h-5" />
//               <span className="text-sm font-medium">{post.comments}</span>
//             </div>
//             <div className="flex items-center gap-1.5 cursor-pointer">
//               <Share2 className="w-5 h-5" />
//               <span className="text-sm font-medium">{post.shares}</span>
//             </div>
//           </div>
//           <Bookmark className="w-5 h-5 cursor-pointer" />
//         </div>

//         <div className="text-sm leading-relaxed">
//           <p>{post.caption}</p>
//           <p className="text-blue-600 mt-1">{post.hashtags}</p>
//         </div>

//         <div className="text-xs text-gray-500">{post.time}</div>
//       </div>
//     </div>
//   );

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Top Navigation */}
//       <header className="bg-white border-b border-gray-200 sticky top-0 z-20">
//         <div className="max-w-[1400px] mx-auto px-6 h-14 flex items-center justify-between">
//           <div className="text-xl font-bold text-blue-600">Hayat.in</div>
          
//           <div className="flex items-center gap-6">
//             <Home className="w-6 h-6 cursor-pointer" />
//             <Link2 className="w-6 h-6 cursor-pointer" />
//             <div className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center cursor-pointer">
//               <PlusSquare className="w-5 h-5" />
//             </div>
//             <Link2 className="w-6 h-6 cursor-pointer" />
//           </div>

//           <div className="flex items-center gap-4">
//             <button className="px-4 py-1.5 text-sm font-medium border border-gray-300 rounded-md hover:bg-gray-50">
//               Register Your Business
//             </button>
//             <div className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center cursor-pointer">
//               <PlusSquare className="w-5 h-5" />
//             </div>
//             <MessageCircle className="w-6 h-6 cursor-pointer" />
//             <div className="relative">
//               <Bell className="w-6 h-6 cursor-pointer" />
//               <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">3</span>
//             </div>
//             <img src="https://i.pravatar.cc/150?u=profile" alt="Profile" className="w-8 h-8 rounded-full cursor-pointer" />
//           </div>
//         </div>
//       </header>

//       <div className="max-w-[1400px] mx-auto flex">
//         {/* Left Sidebar */}
//         <aside className="w-56 sticky top-14 h-screen border-r border-gray-200 bg-white">
//           <div className="p-4">
//             <div className="relative mb-4">
//               <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
//               <input
//                 type="text"
//                 placeholder="Search..."
//                 className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
//               />
//             </div>

//             <nav className="space-y-1">
//               <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 cursor-pointer">
//                 <Play className="w-5 h-5" />
//                 <span className="text-sm font-medium">Videos for you</span>
//               </div>
//               <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 cursor-pointer">
//                 <FileText className="w-5 h-5" />
//                 <span className="text-sm font-medium">Blogs</span>
//               </div>
//               <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 cursor-pointer">
//                 <Bookmark className="w-5 h-5" />
//                 <span className="text-sm font-medium">Saved</span>
//               </div>
//               <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 cursor-pointer">
//                 <User className="w-5 h-5" />
//                 <span className="text-sm font-medium">Profile</span>
//               </div>
//               <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 cursor-pointer">
//                 <Send className="w-5 h-5" />
//                 <span className="text-sm font-medium">Enquiry</span>
//               </div>
//               <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 cursor-pointer">
//                 <Star className="w-5 h-5" />
//                 <span className="text-sm font-medium">Recommendation</span>
//               </div>
//             </nav>
//           </div>

//           <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 space-y-2 text-xs text-gray-500">
//             <div className="flex gap-3">
//               <a href="#" className="hover:underline">About Us</a>
//               <a href="#" className="hover:underline">Business Pro</a>
//             </div>
//             <div className="flex gap-3">
//               <a href="#" className="hover:underline">Help center</a>
//               <a href="#" className="hover:underline">FAQ</a>
//               <a href="#" className="hover:underline">Career</a>
//             </div>
//             <div className="flex gap-3">
//               <a href="#" className="hover:underline">Privacy & Terms</a>
//               <a href="#" className="hover:underline">Language</a>
//             </div>
//           </div>
//         </aside>

//         {/* Main Content */}
//         <main className="flex-1 px-6 py-6">
//           {/* Stories */}
//           <div className="flex gap-4 mb-6">
//             {stories.map((story, idx) => (
//               <div key={idx} className="relative flex-shrink-0">
//                 <img src={story.image} alt={story.username} className="w-28 h-36 object-cover rounded-xl" />
//                 <div className="absolute bottom-2 left-2 right-2">
//                   <div className="bg-white/90 backdrop-blur-sm rounded-md p-1.5">
//                     <div className="text-xs font-semibold">{story.username}</div>
//                     <div className="text-xs text-gray-600">{story.location}</div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Feed Tabs */}
//           <div className="flex gap-8 border-b border-gray-200 mb-6">
//             <button className="pb-3 font-semibold text-sm border-b-2 border-black">Discover</button>
//             <button className="pb-3 font-semibold text-sm text-gray-500 hover:text-gray-900">Following</button>
//             <button className="pb-3 font-semibold text-sm text-gray-500 hover:text-gray-900">Connections</button>
//           </div>

//           {/* Posts */}
//           <div className="space-y-6 max-w-[520px]">
//             {posts.map((post) => (
//               <PostCard key={post.id} post={post} />
//             ))}
//           </div>
//         </main>

//         {/* Right Sidebar */}
//         <aside className="w-80 sticky top-14 h-screen overflow-y-auto p-6 space-y-6">
//           {/* Download App Card */}
//           <div className="bg-white rounded-xl p-4 border border-gray-200 relative">
//             <button 
//               onClick={() => setShowAppModal(!showAppModal)}
//               className="absolute top-2 right-2 p-1 hover:bg-gray-100 rounded-full"
//             >
//               <X className="w-4 h-4" />
//             </button>
//             <div className="text-center mb-4">
//               <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mx-auto mb-3">
//                 <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
//                   <path d="M12 2L2 7v10c0 5.5 3.84 9.74 9 11 5.16-1.26 9-5.5 9-11V7l-10-5z"/>
//                 </svg>
//               </div>
//               <div className="font-semibold mb-1">Download Hayat In App</div>
//             </div>
//             <div className="flex gap-2 mb-3">
//               <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="App Store" className="h-10" />
//               <img src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png" alt="Google Play" className="h-10" />
//             </div>
//             <div className="flex gap-2 justify-center">
//               <div className="bg-gray-100 p-2 rounded">
//                 <div className="w-16 h-16 bg-white flex items-center justify-center">
//                   <div className="w-full h-full" style={{background: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23000'/%3E%3Crect x='10' y='10' width='10' height='10' fill='%23fff'/%3E%3C/svg%3E")`, backgroundSize: 'cover'}}></div>
//                 </div>
//               </div>
//               <div className="bg-gray-100 p-2 rounded">
//                 <div className="w-16 h-16 bg-white flex items-center justify-center">
//                   <div className="w-full h-full" style={{background: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23000'/%3E%3Crect x='10' y='10' width='10' height='10' fill='%23fff'/%3E%3C/svg%3E")`, backgroundSize: 'cover'}}></div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Trending */}
//           <div className="bg-white rounded-xl p-4 border border-gray-200">
//             <div className="flex justify-between items-center mb-4">
//               <h3 className="font-semibold">Trending</h3>
//               <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900">
//                 <ChevronRight className="w-4 h-4" />
//               </button>
//             </div>
//             <div className="space-y-3">
//               {trendingItems.map((item, idx) => (
//                 <div key={idx} className="flex items-center justify-between gap-3">
//                   <div className="flex items-center gap-3 flex-1 min-w-0">
//                     <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
//                     <div className="flex-1 min-w-0">
//                       <div className="font-medium text-sm truncate">{item.name}</div>
//                       <div className="text-xs text-gray-500">{item.distance} | {item.location}</div>
//                     </div>
//                   </div>
//                   <div className="flex items-center gap-2 flex-shrink-0">
//                     <div className="flex items-center gap-0.5 text-xs">
//                       <span className="font-medium">{item.rating}</span>
//                       <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
//                     </div>
//                     <button className="px-3 py-1 text-xs font-semibold text-white bg-blue-500 rounded hover:bg-blue-600">
//                       Follow
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Connections */}
//           <div className="bg-white rounded-xl p-4 border border-gray-200">
//             <div className="flex justify-between items-center mb-4">
//               <h3 className="font-semibold">Connections</h3>
//               <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900">
//                 <ChevronRight className="w-4 h-4" />
//               </button>
//             </div>
//             <div className="space-y-3">
//               {connections.map((user, idx) => (
//                 <div key={idx} className="flex items-center justify-between">
//                   <div className="flex items-center gap-3">
//                     <img src={user.avatar} alt={user.name} className="w-9 h-9 rounded-full" />
//                     <span className="font-medium text-sm">{user.name}</span>
//                   </div>
//                   <button className="px-3 py-1 text-xs font-semibold text-white bg-blue-900 rounded hover:bg-blue-800">
//                     Connect
//                   </button>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </aside>
//       </div>
//     </div>
//   );
// };

// export default FullPageLayout;




import React, { useState } from 'react';
import {
  Home, Link2, PlusSquare, Bell, MessageCircle, Play, FileText, 
  Bookmark, User, Send, Star, MoreVertical, Heart, MessageSquare,
  Share2, Search, X, ChevronRight
} from 'lucide-react';

const FullPageLayout = () => {
  const [showAppModal, setShowAppModal] = useState(false);
  const [activeTab, setActiveTab] = useState('discover');

  const posts = [
    {
      id: 1,
      user: 'Rotana Hotel',
      location: 'Abu Dhabi',
      followers: '3 Followers',
      avatar: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=100',
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600',
      likes: 254,
      comments: '1k',
      shares: 200,
      caption: 'Enjoy daily Happy Hour at Café 28 with great prices on your favorite drinks. Available from 12 PM to 5 PM',
      hashtags: '#Enjoy daily #Happy Hour',
      time: '1 day ago',
      isFollowing: false,
      featured: true
    },
    {
      id: 2,
      user: 'Rotana Hotel',
      location: 'Abu Dhabi',
      followers: '3 Followers',
      avatar: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=100',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600',
      likes: 254,
      comments: '1k',
      shares: 200,
      caption: 'Enjoy daily Happy Hour at Café 28 with great prices on your favorite drinks. Available from 12 PM to 5 PM',
      hashtags: '#Enjoy daily #Happy Hour',
      time: '1 day ago',
      isFollowing: true
    }
  ];

  const stories = [
    { username: 'Falmont Abu...', location: 'Dhabi', image: 'https://images.unsplash.com/photo-1540206395-68808572332f?w=150', avatar: 'https://i.pravatar.cc/150?u=falmont' },
    { username: 'Hooper\'s Abu...', location: 'Dhabi', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150', avatar: 'https://i.pravatar.cc/150?u=hooper' },
    { username: 'Fishman A...', location: 'Dhabi', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150', avatar: 'https://i.pravatar.cc/150?u=fish' }
  ];

  const trendingItems = [
    { name: 'Dubai Desert Safari', distance: '1.8 km', location: 'Al Whdha Mall', rating: '5.0', image: 'https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?w=100' },
    { name: 'Balcon Bar Restaurant', distance: '1.8 km', location: 'Al Whdha Mall', rating: '5.0', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=100' },
    { name: 'Nujum Desert Camp', distance: '1.8 km', location: 'Al Whdha Mall', rating: '5.0', image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=100' },
    { name: 'Balcon Bar Restaurant', distance: '1.8 km', location: 'Al Whdha Mall', rating: '5.0', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=100' },
    { name: 'Nujum Desert Camp', distance: '1.8 km', location: 'Al Whdha Mall', rating: '5.0', image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=100' },
    { name: 'Nujum Desert Camp', distance: '1.8 km', location: 'Al Whdha Mall', rating: '5.0', image: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=100' },
    { name: 'Balcon Bar Restaurant', distance: '1.8 km', location: 'Al Whdha Mall', rating: '5.0', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=100' }
  ];

  const connections = [
    { name: 'Najm Al-Barq', avatar: 'https://i.pravatar.cc/150?u=najm' },
    { name: 'Lina', avatar: 'https://i.pravatar.cc/150?u=lina' },
    { name: 'Amal Zakariya', avatar: 'https://i.pravatar.cc/150?u=amal' },
    { name: 'Khalid Ayman', avatar: 'https://i.pravatar.cc/150?u=khalid' },
    { name: 'Muhamed Rayan', avatar: 'https://i.pravatar.cc/150?u=muhamed' },
    { name: 'Amal Nour Bin', avatar: 'https://i.pravatar.cc/150?u=amalb' }
  ];

  const PostCard = ({ post }) => (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="flex justify-between items-center p-3">
        <div className="flex items-center gap-3">
          <img src={post.avatar} alt={post.user} className="w-10 h-10 rounded-lg object-cover" />
          <div>
            <div className="font-semibold text-sm text-gray-900">{post.user}</div>
            <div className="text-xs text-gray-500">{post.location} · {post.followers}</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {post.isFollowing ? (
            <button className="px-4 py-1.5 text-sm font-semibold text-gray-700 bg-gray-100 rounded-md">
              Following
            </button>
          ) : (
            <button className="px-4 py-1.5 text-sm font-semibold text-blue-500 hover:text-blue-600">
              Follow
            </button>
          )}
          <button className="p-1 hover:bg-gray-100 rounded">
            <MoreVertical className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>
      
      {post.featured && (
        <div className="px-3 pb-2">
          <span className="inline-block px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded">
            Featured
          </span>
        </div>
      )}

      <img src={post.image} alt="Post" className="w-full object-cover" />
      
      <div className="p-3 space-y-3">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-1.5 hover:opacity-70 transition-opacity">
              <Heart className="w-6 h-6 text-red-500" />
              <span className="text-sm font-medium">{post.likes}</span>
            </button>
            <button className="flex items-center gap-1.5 hover:opacity-70 transition-opacity">
              <MessageSquare className="w-6 h-6" />
              <span className="text-sm font-medium">{post.comments}</span>
            </button>
            <button className="flex items-center gap-1.5 hover:opacity-70 transition-opacity">
              <Share2 className="w-6 h-6" />
              <span className="text-sm font-medium">{post.shares}</span>
            </button>
          </div>
          <button className="hover:opacity-70 transition-opacity">
            <Bookmark className="w-6 h-6" />
          </button>
        </div>

        <div className="text-sm leading-relaxed">
          <p className="text-gray-900">{post.caption}</p>
          <p className="text-blue-600 mt-1">{post.hashtags}</p>
        </div>

        <div className="text-xs text-gray-500">{post.time}</div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-16 md:pb-0">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-20">
        <div className="max-w-[1400px] mx-auto px-3 md:px-6 flex items-center justify-between">
          <div className="text-lg md:text-xl font-bold text-blue-600">Hayat.in</div>

          <div className="hidden md:flex items-center gap-10 h-14">
            <button className="h-full flex items-center border-b-2 border-black hover:opacity-70">
              <Home className="w-6 h-6" />
            </button>
            <button className="h-full flex items-center hover:opacity-70">
              <Link2 className="w-6 h-6" />
            </button>
            <button className="h-full flex items-center hover:opacity-70">
              <PlusSquare className="w-6 h-6" />
            </button>
            <button className="h-full flex items-center hover:opacity-70">
              <Link2 className="w-6 h-6" />
            </button>
          </div>

          <div className="flex items-center gap-2 md:gap-3">
            <div className="hidden md:block bg-gray-100 px-4 py-2 rounded-lg">
              <button className="text-sm font-medium text-gray-700 hover:text-gray-900 whitespace-nowrap">
                Register Your Business
              </button>
            </div>
            <div className="bg-gray-100 px-2 md:px-3 py-2 rounded-lg flex items-center gap-2 md:gap-3">
              <button className="hover:opacity-70 hidden md:block">
                <PlusSquare className="w-5 h-5" />
              </button>
              <button className="hover:opacity-70">
                <MessageCircle className="w-5 h-5" />
              </button>
              <button className="relative hover:opacity-70">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">3</span>
              </button>
              <img src="https://i.pravatar.cc/150?u=profile" alt="Profile" className="w-7 h-7 rounded-full cursor-pointer" />
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-[1400px] mx-auto flex">
        <aside className="hidden lg:flex w-56 sticky top-14 h-screen border-r border-gray-200 bg-white flex-col">
          <div className="p-4 flex-1">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                className="w-full pl-9 pr-3 py-2 text-sm bg-white border-b border-gray-300 focus:outline-none focus:border-b-blue-500"
              />
            </div>

            <nav className="space-y-1">
              <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 text-left">
                <Play className="w-5 h-5" />
                <span className="text-sm font-medium">Videos for you</span>
              </button>
              <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 text-left">
                <FileText className="w-5 h-5" />
                <span className="text-sm font-medium">Blogs</span>
              </button>
              <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 text-left">
                <Bookmark className="w-5 h-5" />
                <span className="text-sm font-medium">Saved</span>
              </button>
              <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 text-left">
                <User className="w-5 h-5" />
                <span className="text-sm font-medium">Profile</span>
              </button>
              <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 text-left">
                <Send className="w-5 h-5" />
                <span className="text-sm font-medium">Enquiry</span>
              </button>
              <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 text-left">
                <Star className="w-5 h-5" />
                <span className="text-sm font-medium">Recommendation</span>
              </button>
            </nav>

            <div className="border-t border-gray-200 mt-44 pt-4 space-y-2 text-xs text-gray-500">
              <div className="flex flex-wrap gap-x-3 gap-y-1">
                <a href="#" className="hover:underline">About Us</a>
                <a href="#" className="hover:underline">Business Pro</a>
              </div>
              <div className="flex flex-wrap gap-x-3 gap-y-1">
                <a href="#" className="hover:underline">Help center</a>
                <a href="#" className="hover:underline">FAQ</a>
                <a href="#" className="hover:underline">Career</a>
              </div>
              <div className="flex flex-wrap gap-x-3 gap-y-1">
                <a href="#" className="hover:underline">Privacy & Terms</a>
                <a href="#" className="hover:underline">Language</a>
              </div>
            </div>
          </div>
        </aside>

        <main className="flex-1 px-3 md:px-6 py-4 md:py-6">
          <div className="flex gap-3 md:gap-4 mb-4 md:mb-6 overflow-x-auto pb-2 scrollbar-hide">
            {stories.map((story, idx) => (
              <div key={idx} className="relative flex-shrink-0 cursor-pointer group">
                <img src={story.image} alt={story.username} className="w-24 md:w-28 h-32 md:h-36 object-cover rounded-xl" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-xl"></div>
                <div className="absolute bottom-2 left-2 right-2">
                  <div className="flex items-center gap-1.5 md:gap-2">
                    <img src={story.avatar} alt={story.username} className="w-7 md:w-8 h-7 md:h-8 rounded-lg object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-semibold text-white truncate">{story.username}</div>
                      <div className="text-xs text-white/80">{story.location}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="max-w-full md:max-w-[520px]">
            <div className="flex gap-4 md:gap-8 border-b border-gray-200 mb-4 md:mb-6 overflow-x-auto scrollbar-hide">
              <button
                onClick={() => setActiveTab('discover')}
                className={`pb-3 font-semibold text-sm whitespace-nowrap transition-colors ${
                  activeTab === 'discover'
                    ? 'text-gray-900 border-b-2 border-black'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                Discover
              </button>
              <button
                onClick={() => setActiveTab('following')}
                className={`pb-3 font-semibold text-sm whitespace-nowrap transition-colors ${
                  activeTab === 'following'
                    ? 'text-gray-900 border-b-2 border-black'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                Following
              </button>
              <button
                onClick={() => setActiveTab('connections')}
                className={`pb-3 font-semibold text-sm whitespace-nowrap transition-colors ${
                  activeTab === 'connections'
                    ? 'text-gray-900 border-b-2 border-black'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                Connections
              </button>
            </div>
          </div>

          <div className="max-w-full md:max-w-[520px]">
            <div className="space-y-4 md:space-y-6">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        </main>

        <aside className="hidden xl:block w-80 sticky top-14 h-screen overflow-y-auto p-6 space-y-6">
          <div className="bg-white rounded-xl p-4 border border-gray-200 relative">
            <button 
              onClick={() => setShowAppModal(!showAppModal)}
              className="absolute top-2 right-2 p-1 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="text-center mb-4">
              <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mx-auto mb-3">
                <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L2 7v10c0 5.5 3.84 9.74 9 11 5.16-1.26 9-5.5 9-11V7l-10-5z"/>
                </svg>
              </div>
              <div className="font-semibold mb-1">Download Hayat In App</div>
            </div>
            <div className="flex gap-2 mb-3 items-center">
              <div className="flex-1 h-14 flex items-center justify-center">
                <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="App Store" className="h-full w-auto" />
              </div>
              <div className="flex-1 h-14 flex items-center justify-center">
                <img src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png" alt="Google Play" className="h-full w-auto" />
              </div>
            </div>
            <div className="flex gap-2 justify-center">
              <div className="bg-gray-100 p-2 rounded">
                <div className="w-20 h-20 bg-white border border-gray-200 flex items-center justify-center">
                  <svg className="w-full h-full p-2" viewBox="0 0 100 100" fill="none">
                    <rect x="0" y="0" width="20" height="20" fill="black"/>
                    <rect x="20" y="0" width="20" height="20" fill="white"/>
                    <rect x="40" y="0" width="20" height="20" fill="black"/>
                    <rect x="60" y="0" width="20" height="20" fill="white"/>
                    <rect x="80" y="0" width="20" height="20" fill="black"/>
                    <rect x="0" y="20" width="20" height="20" fill="white"/>
                    <rect x="20" y="20" width="20" height="20" fill="black"/>
                    <rect x="40" y="20" width="20" height="20" fill="white"/>
                    <rect x="60" y="20" width="20" height="20" fill="black"/>
                    <rect x="80" y="20" width="20" height="20" fill="white"/>
                    <rect x="0" y="40" width="20" height="20" fill="black"/>
                    <rect x="20" y="40" width="20" height="20" fill="white"/>
                    <rect x="40" y="40" width="20" height="20" fill="black"/>
                    <rect x="60" y="40" width="20" height="20" fill="white"/>
                    <rect x="80" y="40" width="20" height="20" fill="black"/>
                    <rect x="0" y="60" width="20" height="20" fill="white"/>
                    <rect x="20" y="60" width="20" height="20" fill="black"/>
                    <rect x="40" y="60" width="20" height="20" fill="white"/>
                    <rect x="60" y="60" width="20" height="20" fill="black"/>
                    <rect x="80" y="60" width="20" height="20" fill="white"/>
                    <rect x="0" y="80" width="20" height="20" fill="black"/>
                    <rect x="20" y="80" width="20" height="20" fill="white"/>
                    <rect x="40" y="80" width="20" height="20" fill="black"/>
                    <rect x="60" y="80" width="20" height="20" fill="white"/>
                    <rect x="80" y="80" width="20" height="20" fill="black"/>
                  </svg>
                </div>
              </div>
              <div className="bg-gray-100 p-2 rounded">
                <div className="w-20 h-20 bg-white border border-gray-200 flex items-center justify-center">
                  <svg className="w-full h-full p-2" viewBox="0 0 100 100" fill="none">
                    <rect x="0" y="0" width="20" height="20" fill="black"/>
                    <rect x="20" y="0" width="20" height="20" fill="white"/>
                    <rect x="40" y="0" width="20" height="20" fill="black"/>
                    <rect x="60" y="0" width="20" height="20" fill="white"/>
                    <rect x="80" y="0" width="20" height="20" fill="black"/>
                    <rect x="0" y="20" width="20" height="20" fill="white"/>
                    <rect x="20" y="20" width="20" height="20" fill="black"/>
                    <rect x="40" y="20" width="20" height="20" fill="white"/>
                    <rect x="60" y="20" width="20" height="20" fill="black"/>
                    <rect x="80" y="20" width="20" height="20" fill="white"/>
                    <rect x="0" y="40" width="20" height="20" fill="black"/>
                    <rect x="20" y="40" width="20" height="20" fill="white"/>
                    <rect x="40" y="40" width="20" height="20" fill="black"/>
                    <rect x="60" y="40" width="20" height="20" fill="white"/>
                    <rect x="80" y="40" width="20" height="20" fill="black"/>
                    <rect x="0" y="60" width="20" height="20" fill="white"/>
                    <rect x="20" y="60" width="20" height="20" fill="black"/>
                    <rect x="40" y="60" width="20" height="20" fill="white"/>
                    <rect x="60" y="60" width="20" height="20" fill="black"/>
                    <rect x="80" y="60" width="20" height="20" fill="white"/>
                    <rect x="0" y="80" width="20" height="20" fill="black"/>
                    <rect x="20" y="80" width="20" height="20" fill="white"/>
                    <rect x="40" y="80" width="20" height="20" fill="black"/>
                    <rect x="60" y="80" width="20" height="20" fill="white"/>
                    <rect x="80" y="80" width="20" height="20" fill="black"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <div className="flex items-center gap-1 mb-4">
              <h3 className="font-semibold">Trending</h3>
              <button className="text-gray-600 hover:text-gray-900">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              {trendingItems.map((item, idx) => (
                <div key={idx} className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm truncate">{item.name}</div>
                      <div className="text-xs text-gray-500">{item.distance} | {item.location}</div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2 flex-shrink-0">
                    <button className="px-3 py-1 text-xs font-semibold text-white bg-blue-500 rounded hover:bg-blue-600 transition-colors">
                      Follow
                    </button>
                    <div className="flex items-center gap-0.5 text-xs">
                      <span className="font-medium">{item.rating}</span>
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold">Connections</h3>
              <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              {connections.map((user, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={user.avatar} alt={user.name} className="w-9 h-9 rounded-full" />
                    <span className="font-medium text-sm">{user.name}</span>
                  </div>
                  <button className="px-3 py-1 text-xs font-semibold text-white bg-blue-900 rounded hover:bg-blue-800 transition-colors">
                    Connect
                  </button>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-20">
        <div className="flex items-center justify-around h-16 px-4">
          <button className="flex flex-col items-center gap-1 text-gray-900">
            <Home className="w-6 h-6" />
            <span className="text-xs font-medium">Home</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-500">
            <Search className="w-6 h-6" />
            <span className="text-xs font-medium">Search</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-500">
            <PlusSquare className="w-6 h-6" />
            <span className="text-xs font-medium">Create</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-500">
            <Bell className="w-6 h-6" />
            <span className="text-xs font-medium">Notifications</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-500">
            <User className="w-6 h-6" />
            <span className="text-xs font-medium">Profile</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default FullPageLayout;