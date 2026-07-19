# DEV-550 Hero Banner

## Scope

- Create a component inside atoms folder, called Hero. 
- This hero can have single or multiple image/video
- The design is like this :
@https://www.figma.com/design/aTZrVcKNBAsEbhJWPWsIbY/Design-Presentations?node-id=330-6057&m=dev
- Call Typography and Button component if necessary
- If media is video, there are video config on whether it will autoplay, loop, or muted. 
- if it's multiple, show left right arrow and make it as a slider. 
- if not, then dont show arrow. arrow position is like this figma : 
@https://www.figma.com/design/aTZrVcKNBAsEbhJWPWsIbY/Design-Presentations?node-id=339-15822&m=dev
- registry left and right arrow icon first and call DynamicIcon
- use embla carousel for the slider. 
- Hero can have title, subtitle, and button, or not at all. 
- title, subtitle and button is center horizontally and vertically with gap title - 1 rem - subtitle - 2.5 rem
- by default width & height is full screen, so whatever size of image/video it will fill the container
- dont need to create test
- create storybook for all example
- after creating <Hero> component, call the component on HeroBanner and pass the field by props (integrate)
- this is example of field : 
{
  "MediaType": {
    "value": "Video"
  },
  "HeroImage": {
    "value": {}
  },
  "HeroGIF": {
    "value": {}
  },
  "HeroVideo": {
    "value": {
      "src": "https://xmc-deloittedig5e69-ddseamhpocdcef-dev71fb.sitecorecloud.io/-/media/Project/mh/mh-base/MH-Hero-Banner-Video.mp4?ttc=63917878877&tt=71951C6FDCF3CDA31A3A6BCD8C5AB520",
      "name": "MH Hero Banner Video",
      "displayName": "MH Hero Banner Video",
      "title": "",
      "keywords": "",
      "description": "",
      "extension": "mp4",
      "mimeType": "video/mp4",
      "size": "30584200"
    }
  },
  "VideoPosterImage": {
    "value": {}
  },
  "Title": {
    "value": "Sustainability"
  },
  "SubTitle": {
    "value": ""
  },
  "PrimaryCTA": {
    "value": {
      "href": ""
    }
  },
  "SecondaryCTA": {
    "value": {
      "href": ""
    }
  },
  "AutoPlay": {
    "value": true
  },
  "Mute": {
    "value": true
  },
  "Loop": {
    "value": true
  },
  "ShowControls": {
    "value": false
  }
}

- if primary cta is there render button primary, if secondary then render secondary
