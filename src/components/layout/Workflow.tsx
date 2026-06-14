import WorkflowData from "../../lib/data/WorkflowData";

export default function Services() {
  return (
    <section className="container-wide py-18">
      <div className="mb-3 gap-10">
        <span className="tracking-wider text-sm text-primary/95 text-center uppercase">
          03. Workflow
        </span>
        <h1>
          How I <span className="text-primary"> Work</span>
        </h1>
        <div className="grid md:grid-cols-4 gap-5 grid-cols-2 items-start justify-center py-5">
          {WorkflowData.map((flow) => {
            const Icon = flow.icon;
            return (
              <div className="bg-[#111] rounded-md py-6 px-6">
                <span className="text-3xl w-full text-primary">
                  <Icon />
                </span>
                <h3 className="pt-4 pb-2.5">{flow.title}</h3>
                <p className="text-text/75">{flow.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
