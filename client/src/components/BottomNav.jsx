import React from 'react';
import { Home, Search, User } from 'lucide-react';

const BottomNav = () => {
  return (
    <div className="fixed bottom-0 w-full bg-white border-t flex justify-around py-3 md:hidden">
      <Home />
      <Search />
      <User />
    </div>
  );
};

export default BottomNav;