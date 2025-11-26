import Header from '../../components/header/Header';
import Footer from '../../components/footer/Footer';
import Banner from '../../components/layout/Banner';

export default function Home() {
  return (
    <div>
      <Header />
      <Banner>
        <h2>React + Tailwind CSS</h2>
        <p>A basic React.js and Tailwind CSS core baseline template</p>
      </Banner>

      <div className="mx-auto my-10 max-w-7xl">

        <h2 className="text-3xl mb-4">React.js + Tailwind CSS Template</h2>
        <p className="leading-[2] mb-3">This is a basic React.js and TailwindCSS starter template that serves as a clean foundation for building a new React application.</p>
        <p className="leading-[2]">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas sollicitudin porttitor felis eget placerat. Nullam molestie enim mauris, nec rutrum erat tincidunt a. Mauris sagittis ex non arcu pharetra dictum. Praesent a augue ac nisi ornare convallis. Sed id accumsan diam, eget sodales massa. Donec non magna maximus, sagittis ligula ut, tempus tellus. Etiam convallis neque massa, nec condimentum leo posuere tincidunt. Donec orci mauris, porta id dapibus eu, commodo et mi. Vestibulum mollis velit non lacus consequat, eget malesuada nisl gravida. Curabitur suscipit, orci eu ullamcorper lacinia, metus ligula ultricies elit, vitae gravida eros metus vel lorem. Fusce dapibus quam nec erat ullamcorper, non rutrum odio molestie. Nulla consectetur libero at nisi ultrices, a eleifend ipsum sodales.</p>

      </div>

      <Footer />
    </div>
  );
}