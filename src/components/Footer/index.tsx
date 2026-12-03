import { wedding } from '../../config/wedding'
export default function Footer() {
  return <footer>Designed &amp; Developed by <a href={wedding.footer.whatsapp} target="_blank" rel="noopener noreferrer">{wedding.footer.name}</a></footer>
}
