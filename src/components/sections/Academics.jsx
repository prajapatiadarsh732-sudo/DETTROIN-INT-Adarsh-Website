import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import AcademicCard from "./AcademicCard";
import { academics } from "../../data/academics";

export default function Academics() {
  return (
    <section id="academics" className="overflow-hidden bg-cream-100/55 py-20 sm:py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="Academic Stages"
          title="Learning Built Around Every Age"
          description="The academic journey at Excellence International School is structured to support students at every stage of their development, with age-appropriate methods that build strong skills, confidence, and personal growth."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {academics.map((program, index) => (
            <AcademicCard key={program.id} program={program} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
