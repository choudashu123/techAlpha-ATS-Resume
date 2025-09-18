"use client"


import ResumeEditor from "@/components/editor/ResumeEditor"
export default function PageBuilder(){
  // const [blocks, setBlocks] = useState<Block[]>([])
  
  // const handleDragEnd = (event: DragEndEvent) => {
  //   const { over, active } =event;

  //   if (over?.id === "canvas"){
  //     if (active.id === "text"){
  //       setBlocks([
  //         ...blocks, 
  //         {id: Date.now().toString(), type: "text", content: "New text block" },
  //       ])
  //     }
  //     if (active.id === "image"){
  //       setBlocks([
  //         ...blocks,
  //         { id: Date.now().toString(), type: "image", src: "/banner.png"},
  //       ])
  //     }
  //   }
  // }
  return (
    // <div className="flex h-screen">
    //   <DndContext onDragEnd={handleDragEnd}>
    //     <SideBar />
    //     <Canvas blocks={blocks} />
    //   </DndContext>
    // </div>
    <ResumeEditor />
  )
}