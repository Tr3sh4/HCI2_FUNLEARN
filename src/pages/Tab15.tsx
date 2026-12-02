import React, { useState, useEffect } from 'react';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonButton, IonImg } from '@ionic/react';
import './Tab15.css';




// Define an array of stories with images, titles, descriptions, and multiple scenarios
const stories = [
  { 
    id: 1, 
    title: 'The Adventure Begins', 
    imgSrc: 'https://img.freepik.com/premium-vector/kids-go-hiking-adventures-summer-camp-woods_763064-661.jpg?w=996', 
    description: 'An exciting adventure begins as you embark on a journey!',
    scenarios: [
      { 
        text: 'Once upon a time, in a land far away, an exciting adventure began...',
        imgSrc: 'https://th.bing.com/th/id/OIP.SEJoSvFoCuSQF4H76AncqAHaHa?w=700&h=700&rs=1&pid=ImgDetMain',
      },
      { 
        text: 'The adventurer packed their bags, ready to face whatever challenges lay ahead...',
        imgSrc: 'https://img.freepik.com/premium-photo/pixel-adventure-enchanting-cover-children-s-book-set-dark-forests_931866-24293.jpg',
      },
      { 
        text: 'And so, the journey began as they entered the dense forest, full of mysteries...',
        imgSrc: 'https://img.freepik.com/premium-photo/pixel-adventure-enchanting-cover-children-s-book-set-dark-forests_931866-24537.jpg',
      },
      { 
        text: 'Suddenly, they heard a rustling in the trees. Something was moving near them...',
        imgSrc: 'https://img.freepik.com/premium-photo/pixel-adventure-enchanting-cover-children-s-book-set-dark-forests_931866-24310.jpg',
      },
    ],
  },
  { 
    id: 2, 
    title: 'Jungle Quest', 
    imgSrc: 'https://i.pinimg.com/originals/69/a1/a2/69a1a276b2f7160a5867085766ec6907.jpg', 
    description: 'The jungle holds secrets and treasures waiting to be discovered.',
    scenarios: [
      { 
        text: 'Deep in the jungle, hidden amongst the trees, a great treasure awaited...',
        imgSrc: 'https://st2.depositphotos.com/2835207/9749/v/600/depositphotos_97496876-stock-illustration-jungle-forest-landscape.jpg',
      },
      { 
        text: 'The adventurer noticed strange markings on the trees, leading them deeper into the jungle...',
        imgSrc: 'https://img.freepik.com/free-vector/cartoon-jungle-background-with-tall-trees_23-2148948480.jpg',
      },
      { 
        text: 'Finally, they arrived at the heart of the jungle, where the treasure was hidden beneath the vines...',
        imgSrc: 'https://cdnb.artstation.com/p/assets/images/images/048/145/017/large/w-sofa-a.jpg?1649308114',
      },
      { 
        text: 'A huge waterfall blocked their path. Would they be able to cross and reach the treasure?',
        imgSrc: 'https://static.vecteezy.com/system/resources/previews/000/684/764/non_2x/a-simple-waterfall-nature-landscape-vector.jpg',
      },
    ],
  },
  { 
    id: 3, 
    title: 'The Lost Treasure', 
    imgSrc: 'https://static.vecteezy.com/system/resources/previews/015/485/998/non_2x/cave-with-treasure-gold-coins-and-jewelry-free-vector.jpg', 
    description: 'An ancient treasure map leads you on a thrilling quest.',
    scenarios: [
      { 
        text: 'With the map in hand, the search for the lost treasure began. The path was long, but the reward was worth it...',
        imgSrc: 'https://timvandevall.com/wp-content/uploads/Pirate-Treasure-Map.png',
      },
      { 
        text: 'https://th.bing.com/th/id/OIP.NcKk10oz1zigWybg6VDzIwHaFj?rs=1&pid=ImgDetMain, following the cryptic symbols on the map...',
        imgSrc: 'path/to/treasure2.jpg',
      },
      { 
        text: 'At last, they reached the ancient temple where the treasure was said to be hidden...',
        imgSrc: 'https://i.pinimg.com/736x/f5/dc/65/f5dc65dada80652c3e0773c3aa45f680--temples.jpg',
      },
      { 
        text: 'Inside the temple, the air was thick with mystery, and the treasure seemed just within reach...',
        imgSrc: 'https://static.vecteezy.com/system/resources/previews/015/485/998/non_2x/cave-with-treasure-gold-coins-and-jewelry-free-vector.jpg',
      },
    ],
  },
  { 
    id: 4, 
    title: 'Magic in the Forest', 
    imgSrc: 'https://static.vecteezy.com/system/resources/previews/003/843/723/non_2x/enchanted-forest-landscape-background-free-vector.jpg', 
    description: 'Magic lurks in the heart of the forest, waiting to be uncovered.',
    scenarios: [
      { 
        text: 'As the sun set, the forest began to glow with magical lights, beckoning the adventurer closer...',
        imgSrc: 'https://th.bing.com/th/id/R.ef17a5fdca03907db85c21977aba50c9?rik=Lyq6kcEmYc7CcQ&riu=http%3a%2f%2fimages.all-free-download.com%2fimages%2fgraphiclarge%2fcartoon_landscape_vector_background_278494.jpg&ehk=DhjNUj5Ual9Ju6TKM25OZOGYrtIPG8WX4xiA6im46Sw%3d&risl=&pid=ImgRaw&r=0&sres=1&sresct=1',
      },
      { 
        text: 'The adventurer discovered a hidden path that led deep into the enchanted woods...',
        imgSrc: 'https://th.bing.com/th/id/OIP.d8oqbdV-JVxfVEtsf5K6lwHaEM?w=1920&h=1088&rs=1&pid=ImgDetMain',
      },
      { 
        text: 'A wise old owl appeared, offering a cryptic riddle that would unlock the forest’s secrets...',
        imgSrc: 'https://th.bing.com/th/id/OIP.hYwpghSMdd82vHPKU_yBogHaEJ?w=626&h=351&rs=1&pid=ImgDetMain',
      },
      { 
        text: 'At the heart of the forest, a mystical creature emerged, offering the adventurer a gift...',
        imgSrc: 'https://th.bing.com/th/id/OIP.jJZVpWrDFUAUL5-5xjddPgHaFh?w=590&h=440&rs=1&pid=ImgDetMain',
      },
    ],
  },
  { 
    id: 5, 
    title: 'Space Journey', 
    imgSrc: 'https://www.shutterstock.com/image-vector/space-adventure-cartoon-set-astronaut-600nw-2153284009.jpg', 
    description: 'A journey beyond the stars in search of alien life and adventure.',
    scenarios: [
      { 
        text: 'Blast off into the unknown, as you travel through the stars on a quest to discover alien life...',
        imgSrc: 'https://img.freepik.com/premium-vector/futuristic-spaceship-cockpit-hyper-jump-view-from-space-station-cabin-with-high-tech-control-panel-pilot-seat-cosmic-backdrop-cartoon-interstellar-travel-vector-illustration_229548-5134.jpg?w=1060',
      },
      { 
        text: 'The spaceship soared past distant planets and asteroids, speeding towards an unknown galaxy...',
        imgSrc: 'https://i.pinimg.com/originals/e9/61/8c/e9618c95a799e518425d3ba05d870894.jpg',
      },
      { 
        text: 'Suddenly, a strange signal appeared on the radar. Was it an alien ship or something else?',
        imgSrc: 'https://th.bing.com/th/id/OIP.tpTM44g3hzzpJweP78CDWwHaF8?rs=1&pid=ImgDetMain',
      },
      { 
        text: 'They encountered a strange alien race who offered to share their advanced technology...',
        imgSrc: 'https://thumbs.dreamstime.com/b/flying-saucers-near-earth-eps-vector-illustration-45600504.jpg',
      },
    ],
  },
  { 
    id: 6, 
    title: 'The Haunted House', 
    imgSrc: 'https://media.istockphoto.com/vectors/cartoon-creepy-haunted-house-halloween-night-vector-id1054493570?k=6&m=1054493570&s=612x612&w=0&h=EP1_0GIGPTHh15vsHTqOLROBLibgb-YgisDWQQhq09g=', 
    description: 'Explore a spooky haunted house filled with mystery and secrets.',
    scenarios: [
      { 
        text: 'The doors creaked open slowly as the adventurer stepped inside the haunted house, ready for the mystery that awaited...',
        imgSrc: 'https://static.vecteezy.com/system/resources/previews/029/568/187/non_2x/happy-halloween-background-with-spooky-scary-forest-at-night-tombstone-and-scary-castle-free-vector.jpg',
      },
      { 
        text: 'The air grew colder as they explored the eerie corridors, each room more unsettling than the last...',
        imgSrc: 'https://th.bing.com/th/id/OIP.reSQt0ncXy3RqrSWlsqGNAHaFk?rs=1&pid=ImgDetMain',
      },
      { 
        text: 'A shadow moved quickly across the wall, sending a chill down the adventurer’s spine...',
        imgSrc: 'https://y.yarn.co/118beabb-482a-465f-9312-bebd42b2acac_screenshot.jpg',
      },
      { 
        text: 'At the heart of the house, a ghostly figure appeared, revealing the dark secret of the mansion...',
        imgSrc: 'https://dm0qx8t0i9gc9.cloudfront.net/thumbnails/video/HGATaVJubj6casdeu/videoblocks-happy-halloween-animated-scene-with-ghost-and-haunted-house-4k-video-animation_rfqpcgafw_thumbnail-1080_01.png',
      },
    ],
  },
  { 
    id: 7, 
    title: 'The Time Traveler', 
    imgSrc: 'https://i.pinimg.com/originals/48/c7/9f/48c79fe600a1928140c52abe66876b49.jpg', 
    description: 'Travel through time to uncover ancient secrets and future mysteries.',
    scenarios: [
      { 
        text: 'With a twist of the dial, the time traveler was whisked away to the past, to uncover secrets long forgotten...',
        imgSrc: 'https://th.bing.com/th/id/R.cfa52d6472e5fb2163424446ea5ee7ca?rik=JNkvuFwmJj3nrA&riu=http%3a%2f%2fimg0.joyreactor.com%2fpics%2fpost%2fcomics-Fredo-and-Pidjin-time-machine-future-927128.png&ehk=qj%2fDHAbGzmy42ThdmMQPuq8dwF6eckhkhYtq%2f9nsrNw%3d&risl=&pid=ImgRaw&r=0&sres=1&sresct=1',
      },
      { 
        text: 'In ancient Egypt, the adventurer discovered a hidden tomb filled with treasures from a forgotten era...',
        imgSrc: 'https://i.pinimg.com/originals/48/c7/9f/48c79fe600a1928140c52abe66876b49.jpg',
      },
      { 
        text: 'A mysterious figure appeared, warning the adventurer about the consequences of meddling with time...',
        imgSrc: 'https://th.bing.com/th/id/OIP.iYFFiMJ1QgB10wXV9u0vBgAAAA?w=404&h=316&rs=1&pid=ImgDetMain',
      },
      { 
        text: 'The adventurer then traveled to the distant future, where humanity had evolved into something beyond recognition...',
        imgSrc: 'https://th.bing.com/th/id/OIP.L79dH221aKiiuhIx4yleUAHaHa?w=626&h=626&rs=1&pid=ImgDetMain',
      },
    ],
  },
  { 
    id: 8, 
    title: 'Dragon’s Lair', 
    imgSrc: 'https://theretronetwork.com/wp-content/uploads/2023/01/Dragons-Lair.jpg', 
    description: 'A perilous journey to a dragon’s lair to recover a stolen treasure.',
    scenarios: [
      { 
        text: 'Braving the dark caves, the adventurer approached the dragon’s lair, hoping to recover the stolen treasure before it was too late...',
        imgSrc: 'https://i.pinimg.com/originals/63/1f/31/631f3192b1625c4fdc09be47c3203b5c.jpg',
      },
      { 
        text: 'The dragon’s eyes glowed in the darkness, watching the adventurer’s every move...',
        imgSrc: 'https://static1.cbrimages.com/wordpress/wp-content/uploads/2021/11/Metallic-Dragon-with-Hoard.jpg',
      },
      { 
        text: 'The adventurer found the treasure, but the dragon was guarding it fiercely. What will happen next?',
        imgSrc: 'https://i.pinimg.com/originals/09/c2/a5/09c2a5f8bade0d0a9cdf2f367beddb67.jpg',
      },
      { 
        text: 'A battle ensued, but the adventurer used their wits to outsmart the dragon and escape with the treasure...',
        imgSrc: 'https://cdnb.artstation.com/p/assets/images/images/053/594/231/large/bryan-f-rosado-art-bryanfrosadoart-dragon-mid-web.jpg?1662571402',
      },
    ],
  },
  { 
    id: 9, 
    title: 'Mystery Island', 
    imgSrc: 'https://img.freepik.com/premium-photo/tropical-island-sea-illustration_35766-3084.jpg', 
    description: 'Solve the mystery of a strange island that appears on no maps.',
    scenarios: [
      { 
        text: 'A mysterious island suddenly appeared on the horizon, and the adventurer was determined to uncover its secrets...',
        imgSrc: 'https://cmkt-image-prd.freetls.fastly.net/0.1.0/ps/891656/3625/2417/m1/fpnw/wm1/tropical-island-vector-background-converted1-01-.jpg?1452341343&s=019a8f2043bb73a7b76acaa8ccdad568',
      },
      { 
        text: 'On the island, strange ruins were scattered everywhere, hinting at a long-lost civilization...',
        imgSrc: 'https://image.slidesdocs.com/responsive-images/background/summer-seaside-coconut-tree-beach-powerpoint-background_4b1eeb0532__960_540.jpg',
      },
      { 
        text: 'As they explored deeper, the adventurer discovered an ancient artifact that could unlock the island’s mystery...',
        imgSrc: 'https://th.bing.com/th/id/OIP.FAmYOGrBhGVLim8j7d_5OwHaE7?w=626&h=417&rs=1&pid=ImgDetMain',
      },
      { 
        text: 'But the artifact also triggered a series of dangerous traps! Will the adventurer escape unscathed?',
        imgSrc: 'https://img.freepik.com/premium-photo/awesome-summer-beach-illustration-background-summer-beach-artwork_741910-20435.jpg',
      },
    ],
  },
];




const StorySelectionScreen: React.FC = () => {
  const [selectedStory, setSelectedStory] = useState<any | null>(null); // State for selected story
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState<number>(0); // Track current scenario
  const [action, setAction] = useState<'reading' | 'listening' | null>(null); // State for action (reading or listening)
  const [isReadingAloud, setIsReadingAloud] = useState<boolean>(false); // State to track if reading aloud is active




  // Handle story selection
  const handleStorySelect = (story: any) => {
    setSelectedStory(story); // Set the selected story
    setCurrentScenarioIndex(0); // Start from the first scenario
  };




  // Handle 'Begin Reading' button click
  const handleBeginReading = () => {
    setAction('reading');
  };




  // Handle 'Listen to Story' button click
  const handleListenToStory = () => {
    setAction('listening');
  };


  const handleBackSelection = () => {
    setAction('listening');
  };


  // Handle Next button click in the Reading Screen
  const handleNextScenario = () => {
    if (currentScenarioIndex < selectedStory.scenarios.length - 1) {
      setCurrentScenarioIndex(currentScenarioIndex + 1); // Go to the next scenario
    }
  };




  // Handle Back button click in the Reading Screen
  const handleBackScenario = () => {
    if (currentScenarioIndex > 0) {
      setCurrentScenarioIndex(currentScenarioIndex - 1); // Go back to the previous scenario
    }
  };


  // Function to speak the text using the SpeechSynthesis API
  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US'; // Set language to English
      utterance.pitch = 1; // Adjust pitch (optional)
      utterance.rate = 1; // Adjust rate of speech (optional)




      // Add event listener for when the speech ends
      utterance.onend = () => {
        setIsReadingAloud(false); // Set to "not reading aloud" once the speech ends
      };




      // Start the speech synthesis
      window.speechSynthesis.speak(utterance);
    } else {
      alert('Sorry, your browser does not support speech synthesis.');
    }
  };




  // Handle Read Aloud button click
  const handleReadAloud = () => {
    const currentText = selectedStory.scenarios[currentScenarioIndex].text;




    if (!isReadingAloud) {
      setIsReadingAloud(true); // Mark as reading aloud
      speakText(currentText); // Start reading aloud the current scenario text
    } else {
      window.speechSynthesis.cancel(); // Stop speech synthesis if already reading aloud
      setIsReadingAloud(false); // Mark as not reading aloud
    }
  };




  // Update useEffect to NOT speak automatically when entering listening mode
  useEffect(() => {
    // No automatic speaking here, only speak when the user presses "Read Aloud"
  }, [currentScenarioIndex, action, selectedStory]);




  // Reading Screen component with content for kids
  const ReadingScreen: React.FC<{ story: any }> = ({ story }) => {
    const currentScenario = story.scenarios[currentScenarioIndex]; // Get the current scenario




    return (
      <div className="reading-screen">
        <h2>{story.title}</h2>
        <IonImg className="story-detail-image" src={currentScenario.imgSrc} alt={story.title} />
        <p>{currentScenario.text}</p>




        <div className="navigation-buttons">
          <IonButton
            expand="block"
            fill="solid"
            color="secondary"
            onClick={handleBackScenario}
            disabled={currentScenarioIndex === 0} // Disable back button on the first scenario
          >
            Back
          </IonButton>
          <IonButton
            expand="block"
            fill="solid"
            color="primary"
            onClick={handleNextScenario}
            disabled={currentScenarioIndex === story.scenarios.length - 1} // Disable next button on the last scenario
          >
            Next
          </IonButton>
        </div>




        <IonButton
          expand="block"
          fill="solid"
          color="primary"
          onClick={() => setAction(null)} // Go back to Story Selection screen
        >
          Go Back to Story Selection
        </IonButton>
      </div>
    );
  };




  // Listening Screen component with audio content for kids
  const ListeningScreen: React.FC<{ story: any }> = ({ story }) => {
    const currentScenario = story.scenarios[currentScenarioIndex]; // Get the current scenario




    return (
      <div className="reading-screen">
        <h2>{story.title}</h2>
        <IonImg className="story-detail-image" src={currentScenario.imgSrc} alt={story.title} />
        <p>{currentScenario.text}</p>




        <div className="navigation-buttons">
          <IonButton
            expand="block"
            fill="solid"
            color="secondary"
            onClick={handleBackScenario}
            disabled={currentScenarioIndex === 0} // Disable back button on the first scenario
          >
            Back
          </IonButton>
          <IonButton
            expand="block"
            fill="solid"
            color="primary"
            onClick={handleNextScenario}
            disabled={currentScenarioIndex === story.scenarios.length - 1} // Disable next button on the last scenario
          >
            Next
          </IonButton>
        </div>




        {/* Read Aloud Button */}
        <IonButton
          expand="block"
          fill="solid"
          color="primary"
          onClick={handleReadAloud}
        >
          {isReadingAloud ? "Stop Reading" : "Read Aloud"}
        </IonButton>




        <IonButton
          expand="block"
          fill="solid"
          color="primary"
          onClick={() => setAction(null)} // Go back to Story Selection screen
        >
          Go Back to Story Selection
        </IonButton>
      </div>
    );
  };




  return (
    <IonPage>
      <IonHeader>
  <IonToolbar>
    
    <IonTitle>Storytime Adventure</IonTitle>
    <IonButton slot="end" onClick={() => window.location.href = '/tab13'} color="primary">
      Home
    </IonButton>
  </IonToolbar>
</IonHeader>

      <IonContent fullscreen>
        <div className="storytime-container">
          {/* Conditionally render based on whether a story is selected and the action */}
          {!selectedStory ? (
            // Story Selection Screen
            <div className="story-selection">
              <h2>Select a Story to Begin</h2>
              <p>Choose one of the exciting stories to begin your adventure!</p>




              <div className="story-grid">
                {stories.map((story) => (
                  <div key={story.id} className="story-box" onClick={() => handleStorySelect(story)}>
                    <IonImg className="story-image" src={story.imgSrc} alt={story.title} />
                    <h3 className="story-title">{story.title}</h3>
                  </div>
                ))}
              </div>
            </div>
          ) : action === 'reading' ? (
            // Reading Screen
            <ReadingScreen story={selectedStory} />
          ) : action === 'listening' ? (
            // Listening Screen
            <ListeningScreen story={selectedStory} />
          ) : (
            // Story Detail Screen
            <div className="story-detail">
              <h2>{selectedStory.title}</h2>
              <IonImg className="story-detail-image" src={selectedStory.imgSrc} alt={selectedStory.title} />
              <p>{selectedStory.description}</p>




              <IonButton expand="block" color="primary" onClick={handleBeginReading}>
                Begin Reading
              </IonButton>




              <IonButton expand="block" color="secondary" onClick={handleListenToStory}>
                Listen to Story
              </IonButton>
            </div>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
};




export default StorySelectionScreen;