import { Button } from '../../components/atoms/Button'
import { Tag } from '../../components/atoms/Tag'
import { Heading } from '../../components/atoms/Heading'
import { Text } from '../../components/atoms/Text'
import { Link } from '../../components/atoms/Link'
import { Icon } from '../../components/atoms/Icon'
import { Image } from '../../components/atoms/Image'
import { SkillChip } from '../../components/atoms/SkillChip'
import { PostCard } from '../../components/molecules/PostCard'
import { Breadcrumbs } from '../../components/molecules/Breadcrumbs'
import { HeadingWithUnderline } from '../../components/molecules/HeadingWithUnderline'
import { ProjectCard } from '../../components/molecules/ProjectCard'
import { SkillCard } from '../../components/molecules/SkillCard'
import { SkillGroup } from '../../components/molecules/SkillGroup'
import './DesignSystemPage.css'

const samplePost = {
  slug: 'sample-post',
  title: 'Sample Blog Post Title',
  date: '2025-01-01',
  summary: 'This is a sample summary for testing the post card component with different styles and variants.',
  tags: ['Design', 'React', 'TypeScript'],
  readTime: 5,
  banner: '/projects/placeholder.svg'
}

const breadcrumbItems = [
  { label: 'Home', path: '/' },
  { label: 'Design System' }
]

const sampleProject = {
  title: 'Sample Project',
  description: 'This is a sample project description showcasing how the project card component renders with different content.',
  image: '/projects/placeholder.svg',
  technologies: ['React', 'TypeScript', 'CSS']
}

const sampleSkillCard = {
  title: 'Frontend Development',
  icon: 'code',
  skills: ['React', 'TypeScript', 'JavaScript', 'CSS', 'HTML']
}

export default function DesignSystemPage() {
  return (
    <div className="design-system-page">
      <div className="design-system-content">
        {/* Header */}
        <div className="design-system-section">
          <Heading level="h1">Design System</Heading>
          <Text>A comprehensive showcase of all components and their variants</Text>
        </div>

        {/* Color Palette */}
        <div className="design-system-section">
          <Heading level="h2">Color Palette</Heading>
          
          <div className="color-section">
            <Heading level="h3">Primary Colors</Heading>
            <div className="color-grid">
              <div className="color-card primary-color">
                <div className="color-swatch"></div>
                <Text size="small">Primary Orange<br/>#ffa000</Text>
              </div>
              <div className="color-card primary-light-color">
                <div className="color-swatch"></div>
                <Text size="small">Primary Light<br/>#ffca28</Text>
              </div>
              <div className="color-card primary-dark-color">
                <div className="color-swatch"></div>
                <Text size="small">Primary Dark<br/>#ff6f00</Text>
              </div>
              <div className="color-card secondary-color">
                <div className="color-swatch"></div>
                <Text size="small">Secondary<br/>#ff5d37</Text>
              </div>
            </div>
          </div>

          <div className="color-section">
            <Heading level="h3">Background Colors</Heading>
            <div className="color-grid">
              <div className="color-card bg-default">
                <div className="color-swatch"></div>
                <Text size="small">Default<br/>#FFFAE9</Text>
              </div>
              <div className="color-card bg-paper">
                <div className="color-swatch"></div>
                <Text size="small">Paper<br/>#ffffff</Text>
              </div>
              <div className="color-card bg-1">
                <div className="color-swatch"></div>
                <Text size="small">Background 1<br/>#F7DDAD</Text>
              </div>
              <div className="color-card bg-2">
                <div className="color-swatch"></div>
                <Text size="small">Background 2<br/>#FFFAE9</Text>
              </div>
              <div className="color-card bg-3">
                <div className="color-swatch"></div>
                <Text size="small">Background 3<br/>#FFF4D2</Text>
              </div>
              <div className="color-card bg-4">
                <div className="color-swatch"></div>
                <Text size="small">Background 4<br/>#85AF9F</Text>
              </div>
              <div className="color-card footer-bg">
                <div className="color-swatch"></div>
                <Text size="small">Footer<br/>#434343</Text>
              </div>
            </div>
          </div>

          <div className="color-section">
            <Heading level="h3">Text Colors</Heading>
            <div className="color-grid">
              <div className="color-card text-primary">
                <div className="color-swatch"></div>
                <Text size="small">Primary Text<br/>87% Black</Text>
              </div>
              <div className="color-card text-secondary">
                <div className="color-swatch"></div>
                <Text size="small">Secondary Text<br/>60% Black</Text>
              </div>
              <div className="color-card text-disabled">
                <div className="color-swatch"></div>
                <Text size="small">Disabled Text<br/>38% Black</Text>
              </div>
              <div className="color-card text-primary-dark">
                <div className="color-swatch"></div>
                <Text size="small">On Dark<br/>#ffffff</Text>
              </div>
            </div>
          </div>
        </div>

        {/* Typography */}
        <div className="design-system-section">
          <Heading level="h2">Typography</Heading>
          <div className="typography-showcase">
            <Heading level="h1">Heading 1 - Main Page Title</Heading>
            <Heading level="h2">Heading 2 - Section Title</Heading>
            <Heading level="h3">Heading 3 - Subsection Title</Heading>
            <Text size="large">Large Text - Important content</Text>
            <Text>Default Text - Body content and paragraphs</Text>
            <Text size="small">Small Text - Captions and meta information</Text>
          </div>
        </div>

        {/* Buttons */}
        <div className="design-system-section">
          <Heading level="h2">Buttons</Heading>
          
          <div className="component-group">
            <Heading level="h3">Button Variants</Heading>
            <div className="button-showcase">
              <Button variant="primary" size="large">Primary Large</Button>
              <Button variant="primary" size="medium">Primary Medium</Button>
              <Button variant="primary" size="small">Primary Small</Button>
            </div>
            <div className="button-showcase">
              <Button variant="secondary" size="large">Secondary Large</Button>
              <Button variant="secondary" size="medium">Secondary Medium</Button>
              <Button variant="secondary" size="small">Secondary Small</Button>
            </div>
            <div className="button-showcase">
              <Button variant="primary" disabled>Disabled Button</Button>
            </div>
          </div>
        </div>

        {/* Tags */}
        <div className="design-system-section">
          <Heading level="h2">Tags</Heading>
          <div className="component-group">
            <div className="tag-showcase">
              <Tag>Default Tag</Tag>
              <Tag>Technology</Tag>
              <Tag>React</Tag>
              <Tag>TypeScript</Tag>
            </div>
          </div>
        </div>

        {/* Breadcrumbs */}
        <div className="design-system-section">
          <Heading level="h2">Breadcrumbs</Heading>
          <div className="component-group">
            <Breadcrumbs items={breadcrumbItems} />
          </div>
        </div>

        {/* Links */}
        <div className="design-system-section">
          <Heading level="h2">Links</Heading>
          <div className="component-group">
            <div className="link-showcase">
              <Link href="/">Internal Link</Link>
              <Link href="/posts">Posts Link</Link>
              <Link href="https://github.com" target="_blank">External Link</Link>
            </div>
          </div>
        </div>

        {/* Icons */}
        <div className="design-system-section">
          <Heading level="h2">Icons</Heading>
          <div className="component-group">
            <div className="icon-showcase">
              <Icon name="code" />
              <Icon name="browser" />
              <Icon name="mobile" />
              <Icon name="server" />
              <Icon name="database" />
              <Icon name="cloud" />
            </div>
          </div>
        </div>

        {/* Skill Chips */}
        <div className="design-system-section">
          <Heading level="h2">Skill Chips</Heading>
          <div className="component-group">
            <div className="chip-showcase">
              <SkillChip label="React" />
              <SkillChip label="TypeScript" />
              <SkillChip label="JavaScript" />
              <SkillChip label="CSS" />
              <SkillChip label="Node.js" />
            </div>
          </div>
        </div>

        {/* Heading with Underline */}
        <div className="design-system-section">
          <Heading level="h2">Heading with Underline</Heading>
          <div className="component-group">
            <HeadingWithUnderline level="h2">Sample Heading with Underline</HeadingWithUnderline>
            <HeadingWithUnderline level="h3">Smaller Heading with Underline</HeadingWithUnderline>
          </div>
        </div>

        {/* Project Cards */}
        <div className="design-system-section">
          <Heading level="h2">Project Cards</Heading>
          <div className="component-group">
            <div className="projectcard-showcase">
              <ProjectCard {...sampleProject} />
            </div>
          </div>
        </div>

        {/* Skill Cards */}
        <div className="design-system-section">
          <Heading level="h2">Skill Cards</Heading>
          <div className="component-group">
            <div className="skillcard-showcase">
              <SkillCard {...sampleSkillCard} />
            </div>
          </div>
        </div>

        {/* Post Cards */}
        <div className="design-system-section">
          <Heading level="h2">Post Cards</Heading>
          <div className="component-group">
            <div className="postcard-showcase">
              <PostCard {...samplePost} />
            </div>
          </div>
        </div>

        {/* Background Variations */}
        <div className="design-system-section">
          <Heading level="h2">Components on Different Backgrounds</Heading>
          
          <div className="background-test bg-variant-1">
            <Heading level="h3">On Background Accent (#F7DDAD)</Heading>
            <div className="component-group">
              <Button variant="primary">Primary Button</Button>
              <Button variant="secondary">Secondary Button</Button>
              <Tag>Sample Tag</Tag>
              <Text>Text on background accent</Text>
            </div>
          </div>

          <div className="background-test bg-variant-2">
            <Heading level="h3">On Background Default (#FFFAE9)</Heading>
            <div className="component-group">
              <Button variant="primary">Primary Button</Button>
              <Button variant="secondary">Secondary Button</Button>
              <Tag>Sample Tag</Tag>
              <Text>Text on background default</Text>
            </div>
          </div>

          <div className="background-test bg-variant-3">
            <Heading level="h3">On Background Alt (#FFF4D2)</Heading>
            <div className="component-group">
              <Button variant="primary">Primary Button</Button>
              <Button variant="secondary">Secondary Button</Button>
              <Tag>Sample Tag</Tag>
              <Text>Text on background alt</Text>
            </div>
          </div>

          <div className="background-test bg-dark">
            <Heading level="h3" className="text-white">On Dark Background (#434343)</Heading>
            <div className="component-group">
              <Button variant="primary">Primary Button</Button>
              <Button variant="secondary">Secondary Button</Button>
              <Tag className="dark">Dark Tag</Tag>
              <Text className="text-white">White text on dark background</Text>
            </div>
          </div>

          {/* <div className="background-test bg-variant-4">
            <Heading level="h3" className="text-white">On Green Background (#85AF9F)</Heading>
            <div className="component-group">
              <Button variant="primary">Primary Button</Button>
              <Button variant="secondary">Secondary Button</Button>
              <Tag className="dark">Dark Tag</Tag>
              <Text className="text-white">White text on dark background</Text>
            </div>
          </div> */}
        </div>
      </div>
    </div>
  )
}