export default function Home() {
  return (
    <div>
      <section className="bg-blue-700 text-white p-20 text-center">
        <h1 className="text-4xl font-bold">Welcome to GreenLeaf Primary School</h1>
        <p className="mt-4 text-lg">Quality education that shapes the future.</p>
      </section>

      <section className="p-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white shadow p-6 rounded-lg">
          <h2 className="text-xl font-bold">Admissions</h2>
          <p className="mt-2">Enroll your child easily with our online form.</p>
        </div>
        <div className="bg-white shadow p-6 rounded-lg">
          <h2 className="text-xl font-bold">Academics</h2>
          <p className="mt-2">Explore the subjects and phases we offer.</p>
        </div>
        <div className="bg-white shadow p-6 rounded-lg">
          <h2 className="text-xl font-bold">Gallery</h2>
          <p className="mt-2">View highlights from our school activities.</p>
        </div>
      </section>
    </div>
  );
}
