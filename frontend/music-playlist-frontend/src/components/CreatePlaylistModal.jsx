// import { useState } from "react";
// import { createPlaylist } from "../service/playlistService";

// function CreatePlaylistModal({ closeModal, refresh }) {
//   const [formData, setFormData] = useState({
//     name: "",
//     description: "",
//     category: "",
//   });

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     await createPlaylist(formData);

//     refresh();

//     closeModal();
//   };

//   return (
//     <div className="fixed inset-0 bg-black/50 flex justify-center items-center">

//       <div className="bg-white w-[450px] rounded-xl p-6">

//         <h2 className="text-2xl font-bold mb-5">
//           Create Playlist
//         </h2>

//         <form
//           onSubmit={handleSubmit}
//           className="space-y-4"
//         >
//           <input
//             placeholder="Playlist Name"
//             className="w-full border p-3 rounded-lg"
//             onChange={(e) =>
//               setFormData({
//                 ...formData,
//                 name: e.target.value,
//               })
//             }
//           />

//           <textarea
//             placeholder="Description"
//             className="w-full border p-3 rounded-lg"
//             onChange={(e) =>
//               setFormData({
//                 ...formData,
//                 description: e.target.value,
//               })
//             }
//           />

//           <select
//             className="w-full border p-3 rounded-lg"
//             onChange={(e) =>
//               setFormData({
//                 ...formData,
//                 category: e.target.value,
//               })
//             }
//           >
//             <option>Pop</option>
//             <option>Rock</option>
//             <option>Hip Hop</option>
//             <option>Classical</option>
//           </select>

//           <div className="flex gap-4">
//             <button
//               className="bg-purple-600 text-white px-6 py-2 rounded-lg"
//             >
//               Create
//             </button>

//             <button
//               type="button"
//               onClick={closeModal}
//               className="border px-6 py-2 rounded-lg"
//             >
//               Cancel
//             </button>
//           </div>

//         </form>

//       </div>

//     </div>
//   );
// }

// export default CreatePlaylistModal;