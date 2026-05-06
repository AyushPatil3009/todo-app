const PageContainer = ({ children }) => {
  return (
    // 'flex-1' ensures that if the page doesn't have much content, 
    // it stretches to push the Footer all the way to the bottom!
    <main className="w-full flex-1">   
      {/* This is the magic wrapper that keeps everything perfectly centered and sized */}
      <div className="max-w-7xl mx-auto px-4 py-8">    
        {/* 'children' tells React: "Render whatever is placed inside these tags" */}
        {children}  
      </div>
    </main>
  );
};

export default PageContainer;