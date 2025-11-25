export default function Admissions() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Online Admission Form</h1>

      <form
        action="https://formspree.io/f/yourFormID"
        method="POST"
        className="grid grid-cols-1 gap-4 max-w-lg"
      >
        <input type="text" name="student_name" placeholder="Student Name" className="p-3 border rounded" required />
        <input type="text" name="grade" placeholder="Grade Applying For" className="p-3 border rounded" required />
        <input type="text" name="parent_name" placeholder="Parent/Guardian Name" className="p-3 border rounded" />
        <input type="email" name="email" placeholder="Email" className="p-3 border rounded" required />
        <input type="text" name="phone" placeholder="Phone Number" className="p-3 border rounded" required />
        <textarea name="message" placeholder="Additional Information" className="p-3 border rounded"></textarea>

        <button className="bg-blue-600 text-white py-3 rounded">Submit Application</button>
      </form>
    </div>
  );
}
