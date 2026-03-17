import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { FavoritesProvider } from "./context/FavoritesContext";
import { LikesProvider } from "./context/LikesContext";
import { AuthProvider } from "./context/AuthContext";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Recipes from "./pages/Recipes";
import RecipeDetail from "./pages/RecipeDetail";
import Auth from "./pages/Auth";
import JoinCommunity from "./pages/JoinCommunity";
import AdminDashboard from "./pages/AdminDashboard";
import AddRecipe from "./pages/AddRecipe";
import Collections from "./pages/Collections";
import CollectionDetail from "./pages/CollectionDetail";
import About from "./pages/About";
import Profile from "./pages/Profile";
import Favorites from "./pages/Favorites";
import AIChef from "./pages/AIChef";
import NotFound from "./pages/not-found";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/auth" component={Auth} />
        <Route path="/explore" component={Explore} />
        <Route path="/recipes" component={Recipes} />
        <Route path="/join-community" component={JoinCommunity} />
        <Route path="/recipe/:id" component={RecipeDetail} />
        <Route path="/admin" component={AdminDashboard} />
        <Route path="/add-recipe" component={AddRecipe} />
        <Route path="/collections" component={Collections} />
        <Route path="/collection/:id" component={CollectionDetail} />
        <Route path="/about" component={About} />
        <Route path="/profile" component={Profile} />
        <Route path="/favorites" component={Favorites} />
        <Route path="/ai-chef" component={AIChef} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <FavoritesProvider>
          <LikesProvider>
            <Router />
          </LikesProvider>
        </FavoritesProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
