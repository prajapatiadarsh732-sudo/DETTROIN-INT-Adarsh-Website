import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import FacilityCard from "./FacilityCard";
import { facilities } from "../../data/facilities";

export default function Facilities() {
  return (
    <section id="facilities" className="overflow-hidden bg-white py-20 sm:py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="Holistic Development"
          title="Facilities That Support Every Student"
          description="Beyond the classroom, students grow through sports, creative activities, and real-world skill building — supported by a safe and well-planned campus environment."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map((facility, index) => (
            <FacilityCard key={facility.id} facility={facility} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
