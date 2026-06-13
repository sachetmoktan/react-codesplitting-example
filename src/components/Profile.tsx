import { lazy, Suspense, useState, useTransition } from 'react';
import { exampleFunction } from '../utils/exampleFunc';

const AdminOnly = lazy(() =>
  increaseLoadTime(1000).then(() =>
    import('./AdminOnly').then(module => {
      return { default: module.AdminOnly };
    }),
  ),
); // lazy loading helps component load only if its necessary. we can lazy load sensitive component like this one
// Its better to use export default

export default function Profile() {
  const [isAdmin, setIsAdmin] = useState(false);

  const [isPending, startTransition] = useTransition();

  return (
    <>
      <h1>Profile</h1>
      <button
        className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mb-5'
        onClick={() => {
          alert(exampleFunction());
        }}
      >
        Button with Normal Function
      </button>
      <button
        className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded'
        onClick={() => {
          import('../utils/exampleLazyLoadedFunc.jsx').then(module => {
            alert(module.exampleLazyLoadedFunction());
          });
        }}
      >
        Button with Lazy Loaded Function{' '}
      </button>
      <hr className='my-5' />
      <button
        onClick={() => {
          // UI is not going to update until this is finished so no use of fallback in suspense
          startTransition(() => {
            setIsAdmin(prev => !prev);
          });
        }}
      >
        Toggle Admin{' '}
      </button>

      {/* Lazy Loaded Content that could be only seen by admin and is a heavy component */}
      {/* Here I have not assigned fallback state in suspense. If we don't want to show fallback state, and instead show the older data until new data finished loading, we can use useTransition hook */}
      {isPending && <h2>Pending Transition...</h2>}
      <Suspense>{isAdmin ? <AdminOnly /> : <h2>This is not admin</h2>}</Suspense>
    </>
  );
}

// To increase time before downloading import so to simulate fallback behavior simulating slow internet connection or downloading large file
function increaseLoadTime(time: number) {
  return new Promise(resolve => {
    setTimeout(resolve, time);
  });
}
