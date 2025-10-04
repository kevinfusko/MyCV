import { Mail, MapPin, Phone } from "lucide-react";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-16">
      {/* Hero Section */}
      <section id="about" className="pb-16">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold mb-4">Kevin Fuschetto</h1>
          <p className="text-xl text-muted-foreground mb-6">Software Developer & IT Professional</p>
          <div className="flex flex-col gap-2 text-muted-foreground">
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Rochedale, 4123 QLD
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              0435204929
            </p>
            <p className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              k.fuschetto1999@gmail.com
            </p>
          </div>
          <p className="mt-6 text-lg leading-relaxed">
            Passionate about technology with over three years of hands-on experience as a .NET software developer and a proven background as an IT technician. 
            Currently pursuing a Bachelor of Information Technology at APIC. Outside the tech realm, I find joy in sports and express my creativity through photography.
          </p>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-16">
        <h2 className="text-2xl font-bold mb-8">Experience</h2>
        <div className="space-y-12">
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-semibold">Casu — Landscaping</h3>
                <p className="text-muted-foreground">Labour work, Building and maintaining gardens. Supervisor role.</p>
              </div>
              <p className="text-sm text-muted-foreground">JANUARY 2024 – PRESENT</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-semibold">Azstar Technologies, Brisbane — IT Field Technician</h3>
                <p className="text-muted-foreground">Provided tech support for IT managed services, particularly for supermarket chains and stores.</p>
                <ul className="list-disc list-inside mt-2 text-muted-foreground">
                  <li>Health care integrations</li>
                  <li>Point Of Sales integrations</li>
                  <li>EFTPOS and Point of Sales support</li>
                </ul>
              </div>
              <p className="text-sm text-muted-foreground">OCTOBER 2022 – JULY 2024</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-semibold">NEM S.r.l, Reggio Emilia (Italy) — IT Manager</h3>
                <p className="text-muted-foreground">Network and IT infrastructure management for Helios Technologies Group.</p>
                <p className="mt-2">Led the development of custom web applications using .NET Framework, MVC, C#, SQL Server, and modern web technologies.</p>
              </div>
              <p className="text-sm text-muted-foreground">MARCH 2021 - MAY 2022</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-semibold">Advantis S.r.l, Reggio Emilia (Italy) — .NET Software Developer</h3>
                <p className="text-muted-foreground">Developed custom web applications for health provider and human resource projects.</p>
                <ul className="list-disc list-inside mt-2 text-muted-foreground">
                  <li>Data analysis and database design</li>
                  <li>Back-end and front-end development</li>
                  <li>APIs development</li>
                  <li>Helpdesk support and user training</li>
                </ul>
              </div>
              <p className="text-sm text-muted-foreground">SEPTEMBER 2018 - MARCH 2021</p>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-16">
        <h2 className="text-2xl font-bold mb-8">Education</h2>
        <div className="space-y-8">
          <div className="space-y-2">
            <h3 className="text-lg font-semibold">Bachelor of Information Technology</h3>
            <p className="text-muted-foreground">APIC, Brisbane</p>
            <p className="text-sm text-muted-foreground">FEBRUARY 2025 - PRESENT</p>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-semibold">Diploma of Information Technology</h3>
            <p className="text-muted-foreground">ECA College, Brisbane</p>
            <p className="text-sm text-muted-foreground">AUGUST 2023 – FEBRUARY 2025</p>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-semibold">High School Diploma Information Technology — 84/100</h3>
            <p className="text-muted-foreground">Main subjects: Software Development, Network Infrastructures</p>
            <p className="text-sm text-muted-foreground">SEPTEMBER 2013 - JULY 2018</p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16">
        <h2 className="text-2xl font-bold mb-8">Technical Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Programming Languages</h3>
            <ul className="list-disc list-inside text-muted-foreground">
              <li>C#</li>
              <li>HTML</li>
              <li>CSS</li>
              <li>JavaScript</li>
              <li>jQuery</li>
              <li>SQL</li>
              <li>Visual Basic</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Technologies & Tools</h3>
            <ul className="list-disc list-inside text-muted-foreground">
              <li>.NET Framework</li>
              <li>MVC</li>
              <li>ASP.NET</li>
              <li>Active Directory</li>
              <li>Windows Server</li>
              <li>SQL Server</li>
              <li>Point of Sales Systems</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Interests & Languages Section */}
      <section className="py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-bold mb-4">Interests</h2>
            <ul className="list-disc list-inside text-muted-foreground">
              <li>Photography</li>
              <li>Sports</li>
              <li>Volunteering</li>
              <li>Travel</li>
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-4">Languages</h2>
            <ul className="list-disc list-inside text-muted-foreground">
              <li>Italian</li>
              <li>English</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
