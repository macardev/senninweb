import { useParams } from "react-router-dom"
import ServicePage from "@/components/service/ServicePage"
import NotFound from "@/pages/NotFound"
import { SERVICES } from "@/data/services"

export default function HizmetPage() {
  const { slug } = useParams()
  return SERVICES[slug] ? <ServicePage key={slug} slug={slug} /> : <NotFound />
}
